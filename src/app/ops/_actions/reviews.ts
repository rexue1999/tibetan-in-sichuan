'use server';

import { redirect } from 'next/navigation';
import { actionUserWith, logAudit } from '@/lib/ops/auth';
import { run } from '@/lib/ops/db';
import { uid } from '@/lib/ops/constants';
import { cancelAutoTask, closeAutoTask, getReview } from '@/lib/ops/data';
import { addDays, todaySH } from '@/lib/ops/time';
import { nnum, safeReturn, sn, s } from './util';

export async function createReviewAction(fd: FormData) {
  const user = await actionUserWith('reviews.manage');
  const clientId = s(fd, 'client_id');
  if (!clientId) redirect('/ops/reviews');
  const orderId = sn(fd, 'order_id');
  const status = s(fd, 'status') || 'scheduled';
  const now = new Date().toISOString();
  await run(
    `INSERT INTO ops_reviews (id, client_id, order_id, status, channel, website_display_allowed, website_sync_status, notes, created_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 0, 'not_applicable', ?, ?, ?, ?)`,
    [uid(), clientId, orderId, status, sn(fd, 'channel') || 'email', sn(fd, 'notes'), user.id, now, now],
  );
  await logAudit(user.id, 'review.create', 'review', null, `client ${clientId} (${status})`);
  redirect(safeReturn(fd, `/ops/clients/${clientId}?review=1#reviews`));
}

export async function markInvitationSentAction(fd: FormData) {
  const user = await actionUserWith('reviews.manage');
  const id = s(fd, 'id');
  const review = await getReview(id);
  if (!review) redirect('/ops/reviews');
  const back = safeReturn(fd, `/ops/clients/${review.client_id}#reviews`);
  if (!['scheduled'].includes(review.status)) redirect(back);
  const today = todaySH();
  const now = new Date().toISOString();
  const channel = s(fd, 'channel') || review.channel || 'email';
  await run(
    `UPDATE ops_reviews SET status='invitation_sent', invited_at=?, reminder_due_at=?, channel=?, updated_at=? WHERE id=?`,
    [today, addDays(today, 7), channel, now, id],
  );
  await run(
    `INSERT INTO ops_interactions (id, client_id, type, summary, body, occurred_at, created_by, created_at) VALUES (?, ?, 'review_invitation', ?, ?, ?, ?, ?)`,
    [uid(), review.client_id, 'Review invitation sent', `Channel: ${channel}. One reminder allowed after 7 days if no review and no decline.`, now, user.id, now],
  );
  await closeAutoTask(`review_invite:${id}`, user.id);
  await logAudit(user.id, 'review.invitation_sent', 'review', id, channel);
  redirect(back);
}

export async function markReminderSentAction(fd: FormData) {
  const user = await actionUserWith('reviews.manage');
  const id = s(fd, 'id');
  const review = await getReview(id);
  if (!review) redirect('/ops/reviews');
  const back = safeReturn(fd, `/ops/clients/${review.client_id}#reviews`);
  const today = todaySH();
  // Reminder only once, only after 7 days, only when no review and no decline.
  if (!['invitation_sent', 'reminder_due'].includes(review.status)) redirect(back);
  if (review.reminded_at) redirect(back);
  if (review.reminder_due_at && review.reminder_due_at > today) redirect(back);
  const now = new Date().toISOString();
  await run(`UPDATE ops_reviews SET status='invitation_sent', reminded_at=?, updated_at=? WHERE id=?`, [today, now, id]);
  await run(
    `INSERT INTO ops_interactions (id, client_id, type, summary, body, occurred_at, created_by, created_at) VALUES (?, ?, 'review_invitation', ?, ?, ?, ?, ?)`,
    [uid(), review.client_id, 'One-time review reminder sent', 'This was the second and final contact about reviews.', now, user.id, now],
  );
  await closeAutoTask(`review_reminder:${id}`, user.id);
  await logAudit(user.id, 'review.reminder_sent', 'review', id, null);
  redirect(back);
}

export async function markReviewReceivedAction(fd: FormData) {
  const user = await actionUserWith('reviews.manage');
  const id = s(fd, 'id');
  const review = await getReview(id);
  if (!review) redirect('/ops/reviews');
  const back = safeReturn(fd, `/ops/clients/${review.client_id}#reviews`);
  const now = new Date().toISOString();
  const today = todaySH();
  await run(
    `UPDATE ops_reviews SET status='review_received', platform=?, rating=?, review_text=?, review_url=?, received_at=?, reply_status=CASE WHEN reply_status IS NULL OR reply_status='none' THEN 'draft' ELSE reply_status END, updated_at=? WHERE id=?`,
    [sn(fd, 'platform'), nnum(fd, 'rating'), sn(fd, 'review_text'), sn(fd, 'review_url'), s(fd, 'received_at') || today, now, id],
  );
  await run(
    `INSERT INTO ops_interactions (id, client_id, type, summary, body, occurred_at, created_by, created_at) VALUES (?, ?, 'review_received', ?, ?, ?, ?, ?)`,
    [uid(), review.client_id, 'Review received', `Platform: ${sn(fd, 'platform') || '—'} · Rating: ${sn(fd, 'rating') || '—'}`, now, user.id, now],
  );
  await cancelAutoTask(`review_invite:${id}`, user.id);
  await cancelAutoTask(`review_reminder:${id}`, user.id);
  await logAudit(user.id, 'review.received', 'review', id, `rating ${sn(fd, 'rating') || '—'}`);
  redirect(back);
}

export async function markReviewDeclinedAction(fd: FormData) {
  const user = await actionUserWith('reviews.manage');
  const id = s(fd, 'id');
  const review = await getReview(id);
  if (!review) redirect('/ops/reviews');
  const back = safeReturn(fd, `/ops/clients/${review.client_id}#reviews`);
  const now = new Date().toISOString();
  await run(`UPDATE ops_reviews SET status='declined', updated_at=? WHERE id=?`, [now, id]);
  await cancelAutoTask(`review_invite:${id}`, user.id);
  await cancelAutoTask(`review_reminder:${id}`, user.id);
  await logAudit(user.id, 'review.declined', 'review', id, 'Stop all review contact');
  redirect(back);
}

export async function closeReviewAction(fd: FormData) {
  const user = await actionUserWith('reviews.manage');
  const id = s(fd, 'id');
  const review = await getReview(id);
  if (!review) redirect('/ops/reviews');
  const back = safeReturn(fd, `/ops/clients/${review.client_id}#reviews`);
  await run(`UPDATE ops_reviews SET status='closed', updated_at=? WHERE id=?`, [new Date().toISOString(), id]);
  await cancelAutoTask(`review_invite:${id}`, user.id);
  await cancelAutoTask(`review_reminder:${id}`, user.id);
  await logAudit(user.id, 'review.closed', 'review', id, null);
  redirect(back);
}

export async function updateReviewAction(fd: FormData) {
  const user = await actionUserWith('reviews.manage');
  const id = s(fd, 'id');
  const review = await getReview(id);
  if (!review) redirect('/ops/reviews');
  const back = safeReturn(fd, `/ops/clients/${review.client_id}#reviews`);
  const allowed = sn(fd, 'website_display_allowed') === '1' ? 1 : 0;
  // Website display is only meaningful for a real, received review.
  const displayAllowed = review.status === 'review_received' && allowed ? 1 : 0;
  const syncStatus = s(fd, 'website_sync_status') || 'not_applicable';
  const replyStatus = s(fd, 'reply_status') || 'none';
  const publishedAt = replyStatus === 'published' && !review.reply_published_at ? new Date().toISOString() : replyStatus === 'published' ? review.reply_published_at : null;
  await run(
    `UPDATE ops_reviews SET channel=?, platform=?, rating=?, review_text=?, review_url=?, received_at=?, reply_status=?, reply_text=?, reply_published_at=?, website_display_allowed=?, website_sync_status=?, notes=?, updated_at=? WHERE id=?`,
    [
      sn(fd, 'channel') || review.channel,
      sn(fd, 'platform'),
      nnum(fd, 'rating'),
      sn(fd, 'review_text'),
      sn(fd, 'review_url'),
      sn(fd, 'received_at'),
      replyStatus,
      sn(fd, 'reply_text'),
      publishedAt,
      displayAllowed,
      displayAllowed ? syncStatus : 'not_applicable',
      sn(fd, 'notes'),
      new Date().toISOString(),
      id,
    ],
  );
  await logAudit(user.id, 'review.update', 'review', id, `reply=${replyStatus}; display=${displayAllowed}; sync=${displayAllowed ? syncStatus : 'not_applicable'}`);
  redirect(back);
}
