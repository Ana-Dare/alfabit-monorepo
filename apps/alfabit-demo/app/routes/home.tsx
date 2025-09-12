import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { Button } from "@anadare/alfabit-button";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Componente botão" },
    { name: "description", content: "" },
  ];
}

export default function Home() {
  return (
    <>
      <Welcome />
      <Button>Hello</Button>
    </>
  );
}
