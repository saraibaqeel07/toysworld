import { waLink, generalMessage } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={waLink(generalMessage)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <span className="wa-float-pulse" />
      <WhatsAppIcon size={30} />
      <span className="wa-float-tip">Need help? Chat with us!</span>
    </a>
  );
}
