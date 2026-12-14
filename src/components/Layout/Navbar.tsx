import { Link } from "react-router";
import { SignedIn, SignedOut, SignInButton, useUser, UserButton } from "@clerk/clerk-react";
import { Button } from "@/components/ui/Button";
import { CircleUserRound, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { isSignedIn, user } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((open) => !open);
  const closeMenu = () => setIsOpen(false);

  return (
    <header>
      <nav>
        <div className="flex justify-between items-center">
          <div className="title">
            <Link to="/" onClick={closeMenu}>
              <h1 className="text-4xl cursor-pointer">Marmalade Recipes</h1>
            </Link>
          </div>

          <div className="flex items-center gap-2 ml-auto">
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
            </div>

            <Button
              type="button"
              onClick={toggleMenu}
              className="md:hidden "
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>

            <SignedIn>
              <UserButton />
            </SignedIn>
            <SignedOut>
              <SignInButton>
                <Button variant="text" aria-label="Sign in" title="Sign in">
                  <CircleUserRound size={24} />
                </Button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`grid transition-[grid-template-rows,visibility] duration-300 ease-in-out md:hidden ${
            isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-2 py-2">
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
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
