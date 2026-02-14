export default function Footer() {
  return (
    <footer className="bg-[var(--gold)] text-white py-10 text-center">
      <h3 className="font-['Playfair_Display'] text-xl mb-2">
        Miri Makeup & Hair
      </h3>
      <p>Piazza II Giugno, 11/1, Vinovo, Italy</p>
      <p>+39 338 194 0160</p>
      <p className="mt-4 text-sm">Women-Owned Business</p>
      <p className="mt-2 text-xs">
        © {new Date().getFullYear()} All Rights Reserved
      </p>
    </footer>
  );
}
