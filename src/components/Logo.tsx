import TaniConnectLogo from "../assets/TaniConnectLogo.jpeg";

interface LogoProps {
  className?: string;
  showText?: boolean;
 iconSize?: number;
}

export default function Logo({
  className="",
  showText=false,
  iconSize=40
}: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={TaniConnectLogo}
        alt="TaniConnect"
        width={iconSize}
        height={iconSize}
        className="object-contain"
      />

      {showText && (
        <>
          <span className="font-bold text-[#302016]">
            TaniConnect
          </span>

          <span className="font-bold text-[#5a803f]">
            WojaKopi
          </span>
        </>
      )}
    </div>
  );
}
