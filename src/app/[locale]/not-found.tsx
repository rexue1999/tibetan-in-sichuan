import NotFoundBody from '../../components/NotFound';

/**
 * 404 inside a valid locale subtree (unknown trip or guide slug). The layout
 * (nav, footer, stylesheets) already wraps this, so it only renders the body.
 */
export default function LocaleNotFound() {
  return (
    <section className="min-h-screen pt-32 pb-24 px-6 bg-[#F5F2ED] flex items-center">
      <NotFoundBody />
    </section>
  );
}
