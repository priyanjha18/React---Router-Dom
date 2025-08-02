import { Outlet } from "react-router-dom";
import MainNavigation from "../Components/MainNavigation";
import Classes from "./Root.module.css";
function RootLayout() {
  return (
    <>
      <MainNavigation></MainNavigation>
      <main className={Classes.content}>
        
      <Outlet></Outlet>
      </main>
    </>
  );
}
export default RootLayout;
