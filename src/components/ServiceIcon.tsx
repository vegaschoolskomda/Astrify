import {
  Globe,
  PenTool,
  Code2,
  Wrench,
  KeyRound,
  MessageSquare,
  QrCode,
  Server,
  Smartphone,
} from "lucide-react";
import type { ServiceDef } from "@/lib/types";

export function ServiceIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: ServiceDef["iconKey"];
  className?: string;
}) {
  const props = { className, "aria-hidden": true as const, strokeWidth: 1.75 };
  switch (iconKey) {
    case "globe":
      return <Globe {...props} />;
    case "pen-tool":
      return <PenTool {...props} />;
    case "code":
      return <Code2 {...props} />;
    case "wrench":
      return <Wrench {...props} />;
    case "key-round":
      return <KeyRound {...props} />;
    case "message-square":
      return <MessageSquare {...props} />;
    case "qr-code":
      return <QrCode {...props} />;
    case "server":
      return <Server {...props} />;
    case "smartphone":
      return <Smartphone {...props} />;
    default:
      return <Globe {...props} />;
  }
}
