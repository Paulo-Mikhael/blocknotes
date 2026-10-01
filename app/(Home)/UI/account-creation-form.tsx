import Button from "../../src/components/button";
import Form from "../../src/components/form";

export default function AccountCreationForm() {
  return (
    <Form className="mt-4 space-y-3">
      <Form.Field>
        <Form.Label htmlFor="account-name">Nome</Form.Label>
        <Form.Input
          id="account-name"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Seu nome"
        />
      </Form.Field>

      <Form.Field>
        <Form.Label htmlFor="account-email">E-mail</Form.Label>
        <Form.Input
          id="account-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
        />
      </Form.Field>

      <Form.Field>
        <Form.Label htmlFor="account-password">Senha</Form.Label>
        <Form.Input
          id="account-password"
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="Crie uma senha"
        />
      </Form.Field>

      <Button variant="secondary">Criar conta</Button>
    </Form>
  );
}
