import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="w-full max-w-md rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Iniciar sesión</h1>
        <p className="mt-2 text-sm text-slate-500">
          Accede a tu cuenta de NeoCell ERP cuando el sistema esté listo.
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Correo electrónico</label>
            <Input type="email" placeholder="tucorreo@dominio.com" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Contraseña</label>
            <Input type="password" placeholder="********" />
          </div>

          <Button type="button" className="w-full">Entrar</Button>
        </form>
      </div>
    </div>
  );
}
