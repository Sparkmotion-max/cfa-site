/**
 * A basic newsletter sign‑up form that posts to Netlify Forms.
 * The form uses `name="newsletter"` and a hidden form-name input to tell
 * Netlify how to collect submissions without a backend. Update the form
 * attributes as needed if you integrate with a different service.
 */
export default function Newsletter() {
  return (
    <form
      name="newsletter"
      method="POST"
      data-netlify="true"
      className="flex flex-col sm:flex-row gap-2 w-full max-w-md"
    >
      <input type="hidden" name="form-name" value="newsletter" />
      <input
        name="email"
        type="email"
        required
        placeholder="Your email"
        className="flex-1 rounded-xl border border-gray-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-brand"
      />
      <button
        type="submit"
        className="mt-2 sm:mt-0 px-4 py-2 rounded-xl bg-accent text-white font-semibold hover:bg-accent/90 active:scale-95 transition-transform"
      >
        Join
      </button>
    </form>
  );
}