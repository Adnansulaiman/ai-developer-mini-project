import { type ReactNode, useState } from "react";
import { Sheet, SheetTrigger, SheetContent } from "./ui/sheet";
import { Button } from "./ui/button";
import { FaHome, FaBookOpen, FaHeart, FaInfoCircle, FaBars } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
	{ name: "Home", to: "/", icon: <FaHome /> },
	{ name: "Browse Recipes", to: "/browse", icon: <FaBookOpen /> },
	{ name: "Favorites", to: "/favorites", icon: <FaHeart /> },
	{ name: "About", to: "/about", icon: <FaInfoCircle /> },
];

export default function Layout({ children }: { children: ReactNode }) {
	const location = useLocation();
	const [sidebarOpen, setSidebarOpen] = useState(false);

	const NavLinks = ({ onClick }: { onClick?: () => void }) => (
		<nav className="flex flex-col gap-2 mt-6">
			{navLinks.map((link) => (
				<Link
					key={link.name}
					to={link.to}
					className={`flex items-center gap-3 px-4 py-2 rounded-md text-base font-medium hover:bg-blue-100 transition ${
						location.pathname === link.to ? "bg-blue-200 font-semibold" : ""
					}`}
					onClick={onClick}
				>
					<span className="text-lg">{link.icon}</span>
					{link.name}
				</Link>
			))}
		</nav>
	);

	return (
		<div className="min-h-screen bg-gray-100">
			{/* Header */}
			<header className="flex items-center justify-between bg-white px-4 py-3 shadow-md fixed w-full z-20">
				<div className="flex items-center gap-2">
					{/* Mobile sidebar trigger */}
					<div className="md:hidden">
						<Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
							<SheetTrigger asChild>
								<Button variant="ghost" size="icon">
									<FaBars className="text-2xl" />
								</Button>
							</SheetTrigger>
							<SheetContent side="left" className="p-0 bg-white w-64">
								<div className="pt-6 pb-4 px-4 border-b">
									<span className="text-xl font-bold">Menu</span>
								</div>
								<NavLinks onClick={() => setSidebarOpen(false)} />
							</SheetContent>
						</Sheet>
					</div>
					<span className="text-xl font-bold text-blue-600">Recipe App</span>
				</div>
				<div>
					{/* Add profile/settings here if needed */}
				</div>
			</header>

			{/* Sidebar (desktop only) */}
			<aside className="hidden md:flex fixed top-0 left-0 h-full w-64 glass flex-col pt-20 z-10">
				<NavLinks />
			</aside>

			{/* Main content */}
			<main className="pt-16 md:pl-64 transition-all">
				<div className="max-w-4xl mx-auto px-4 py-8">{children}</div>
			</main>
		</div>
	);
}