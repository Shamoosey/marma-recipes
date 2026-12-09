import { Link } from "react-router";
import { SignedIn, SignedOut, SignInButton, useUser, UserButton } from "@clerk/clerk-react";
import { Button } from "@/components/ui/Button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { isSignedIn, user } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((open) => !open);
  const closeMenu = () => setIsOpen(false);

  return (
    <header>
      <nav className="flex justify-between items-center">
        <div className="title m-w-60">
          <Link to="/">
            <h1 className="text-4xl cursor-pointer">Marmalade Recipes</h1>
          </Link>
        </div>

        <button onClick={toggleMenu} className="md:hidden p-2" aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex flex-row gap-4 justify-around items-center">
          <Link to="/recipes">
            <Button variant="text">All Recipes</Button>
          </Link>
          {isSignedIn && (
            <>
              <Link to="/recipes/saved-recipes">
                <Button variant="text">Saved Recipes</Button>
              </Link>
              <Link to={`/recipes/user-recipes/${user?.id}`}>
                <Button variant="text">My Recipes</Button>
              </Link>
              <Link to="/recipes/create">
                <Button variant="text">Create Recipe</Button>
              </Link>
            </>
          )}
          <SignedIn>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton>
              <Button variant="text">Sign In</Button>
            </SignInButton>
          </SignedOut>
        </div>

        {/* Mobile backdrop */}
        {isOpen && <div className="fixed inset-0 z-40 md:hidden" onClick={closeMenu} />}

        {/* Mobile drawer */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg md:hidden z-50 transform transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}>
          <div className="flex flex-col gap-2 p-4">
            <button onClick={closeMenu} className="self-end p-2 mb-4" aria-label="Close menu">
              <X size={24} />
            </button>

            <Link to="/recipes" onClick={closeMenu}>
              <Button className="w-full">All Recipes</Button>
            </Link>

            {isSignedIn && (
              <>
                <Link to="/recipes/saved-recipes" onClick={closeMenu}>
                  <Button className="w-full">Saved Recipes</Button>
                </Link>
                <Link to={`/recipes/user-recipes/${user?.id}`} onClick={closeMenu}>
                  <Button className="w-full">My Recipes</Button>
                </Link>
                <Link to="/recipes/create" onClick={closeMenu}>
                  <Button className="w-full">Create Recipe</Button>
                </Link>
              </>
            )}

            <div className="pt-2 border-t flex justify-center">
              <SignedIn>
                <UserButton />
              </SignedIn>
              <SignedOut>
                <SignInButton>
                  <Button className="w-full">Sign In</Button>
                </SignInButton>
              </SignedOut>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
