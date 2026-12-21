import { Link } from "react-router";

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "~/components/ui/navigation-menu"

export const Header = () => {
  return (
    <div className="fixed flex px-6 w-screen h-14 items-center drop-shadow-2xl border-b bg-white border-gray-300 shadow-xs">
      <Link
        to="/"
        className="mr-4 rounded-sm text-lg font-bold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Convert!
      </Link>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to="/video">video size</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to="/image">image size</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to="/imageconvert">image format</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to="/base64image">base64 to image</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};
