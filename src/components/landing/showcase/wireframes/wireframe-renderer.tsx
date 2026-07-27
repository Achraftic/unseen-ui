import { ButtonWireframe } from "./button-wireframe";
import { CardWireframe } from "./card-wireframe";
import { InputWireframe } from "./input-wireframe";
import { HeaderWireframe } from "./header-wireframe";
import { FaqWireframe } from "./faq-wireframe";
import { ChatWireframe } from "./chat-wireframe";

export function WireframeRenderer({ id }: { id: string }) {
  switch (id) {
    case "button":
      return <ButtonWireframe />;
    case "card":
      return <CardWireframe />;
    case "input":
      return <InputWireframe />;
    case "header-01":
    case "header-02":
      return <HeaderWireframe />;
    case "faqs":
      return <FaqWireframe />;
    case "chat":
    case "chat01":
      return <ChatWireframe />;
    default:
      return <CardWireframe />;
  }
}
