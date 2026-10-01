import Button from "@/app/src/components/button";
import GoogleMark from "@/public/svg/GoogleMark";

export default function GoogleSignInButton() {
  return (
    <Button
      variant="primary"
      size="large"
      className="mt-3 gap-3 text-[14px] font-medium"
    >
      <GoogleMark />
      Entrar com o Google
    </Button>
  );
}
