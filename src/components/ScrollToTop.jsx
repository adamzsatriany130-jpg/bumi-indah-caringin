import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // Memaksa layar ke posisi paling atas (0,0)
  }, [pathname]);

  return null;
}