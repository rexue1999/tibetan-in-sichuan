import { CONTACT_CHANNELS, PREFERRED_LANGUAGES } from '@/lib/ops/constants';
import { dateOf } from '@/lib/ops/time';
import type { ClientRow } from '@/lib/ops/data';
import { Field, inputCls } from './ui';

export function ClientFields({
  client,
  assignOptions,
}: {
  client?: Partial<ClientRow>;
  assignOptions?: { id: string; name: string; role: string }[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <Field label="Client name *">
        <input name="name" required defaultValue={client?.name || ''} className={inputCls} />
      </Field>
      <Field label="Country or region">
        <input name="country" defaultValue={client?.country || ''} className={inputCls} placeholder="e.g. United States" />
      </Field>
      <Field label="Contact channel">
        <select name="contact_channel" defaultValue={client?.contact_channel || ''} className={inputCls}>
          <option value="">—</option>
          {CONTACT_CHANNELS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Email">
        <input name="email" type="email" defaultValue={client?.email || ''} className={inputCls} />
      </Field>
      <Field label="Phone / WhatsApp">
        <input name="phone" defaultValue={client?.phone || ''} className={inputCls} placeholder="+1 ..." />
      </Field>
      <Field label="Preferred language">
        <select name="preferred_language" defaultValue={client?.preferred_language || ''} className={inputCls}>
          <option value="">—</option>
          {PREFERRED_LANGUAGES.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Party size">
        <input name="party_size" type="number" min={1} defaultValue={client?.party_size ?? ''} className={inputCls} />
      </Field>
      <Field label="Travel dates" hint="Free text, e.g. 2027-05-10 to 2027-05-16 or May 2027">
        <input name="travel_dates" defaultValue={client?.travel_dates || ''} className={inputCls} />
      </Field>
      <Field label="Days">
        <input name="days" type="number" min={1} defaultValue={client?.days ?? ''} className={inputCls} />
      </Field>
      <Field label="Destinations">
        <input name="destinations" defaultValue={client?.destinations || ''} className={inputCls} placeholder="e.g. Siguniang, Danba, Tagong" />
      </Field>
      <Field label="Budget range">
        <input name="budget_range" defaultValue={client?.budget_range || ''} className={inputCls} placeholder="e.g. US$1,200–1,500 pp" />
      </Field>
      <Field label="Source">
        <input name="source" defaultValue={client?.source || ''} className={inputCls} placeholder="Website, referral, Instagram…" />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Travel preferences">
          <textarea name="preferences" rows={2} defaultValue={client?.preferences || ''} className={inputCls} placeholder="Pace, interests, hotel style, photography, food…" />
        </Field>
      </div>
      <Field label="Special needs">
        <textarea name="special_needs" rows={2} defaultValue={client?.special_needs || ''} className={inputCls} placeholder="Altitude, mobility, dietary, children…" />
      </Field>
      <Field label="Next follow-up date">
        <input name="next_follow_up_at" type="date" defaultValue={client?.next_follow_up_at ? dateOf(client.next_follow_up_at) : ''} className={inputCls} />
      </Field>
      {assignOptions ? (
        <Field label="Client owner (负责人)">
          <select name="assigned_to" defaultValue={client?.assigned_to || ''} className={inputCls}>
            {assignOptions.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role})
              </option>
            ))}
          </select>
        </Field>
      ) : null}
      <div className="sm:col-span-2 lg:col-span-3">
        <Field label="Notes / requirements summary">
          <textarea name="notes" rows={2} defaultValue={client?.notes || ''} className={inputCls} />
        </Field>
      </div>
    </div>
  );
}
