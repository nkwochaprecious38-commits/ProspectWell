import Nav from "./Nav"; import Footer from "./Footer";
export default function SiteShell({ children }: { children: React.ReactNode }) { return (<><Nav />{children}<Footer /></>); }
