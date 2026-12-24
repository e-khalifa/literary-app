import { Outlet } from "react-router";
import { NavBar } from "./NavBar";

export function Layout() {
    return (
        <div className="layout">
            <header>
                <NavBar></NavBar>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                <p>A small corner of the internet for readers</p>
            </footer>
        </div>
    )
}