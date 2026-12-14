export function Footer() {
  return (
    <footer className="flex flex-col md:flex-row gap-2">
      <span>&copy; Marmalade Recipes {new Date().getFullYear()}</span>
      <div className="md:block hidden">&mdash;</div>
      <span>Shamus Osler</span>
    </footer>
  );
}
