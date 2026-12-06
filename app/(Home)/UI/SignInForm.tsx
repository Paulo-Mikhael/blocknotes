import Button from "@/components/Button";
import TextField from "@/components/TextField";

export default function SignInForm() {
  return (
    <>
      <h2 className="text-[20px] leading-tight font-bold tracking-[-0.035em] text-text">
        Entrar na sua conta
      </h2>
      <p className="mt-2 text-[13px] leading-[1.55] text-text-secondary">
        Entre com seu e-mail e senha ou continue com sua conta Google.
      </p>
      <form className="mt-5 space-y-4">
        <TextField.Root id="email" type="email">
          <TextField.Label>E-mail</TextField.Label>
          <TextField.Control>
            <TextField.Input
              name="email"
              autoComplete="email"
              required
              placeholder="voce@exemplo.com"
            />
          </TextField.Control>
        </TextField.Root>

        <TextField.Root id="password" type="password">
          <TextField.Label>Senha</TextField.Label>
          <TextField.Control>
            <TextField.Input
              name="password"
              autoComplete="current-password"
              required
              placeholder="Digite sua senha"
            />
            <TextField.PasswordToggle />
          </TextField.Control>
        </TextField.Root>

        <p className="text-right text-[12px] font-medium text-main">
          Esqueceu sua senha?
        </p>

        <Button.Root
          type="submit"
          className="mt-0 flex min-h-11 w-full items-center justify-center rounded-[8px] bg-main px-4 text-[13px] font-medium text-white shadow-[0_2px_5px_rgba(37,99,235,0.24)] transition-colors hover:bg-main-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-main"
        >
          <Button.Label>Entrar</Button.Label>
        </Button.Root>
      </form>
    </>
  );
}
