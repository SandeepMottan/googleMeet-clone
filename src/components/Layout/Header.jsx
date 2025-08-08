import Logo from "@/components/Layout/Logo";
import ProfileBox from "@/components/ProfileBox";

export default function Header() {
  return (
    <div className="flex items-center justify-between px-5">
      <Logo />
      <ProfileBox />
    </div>
  );
}
