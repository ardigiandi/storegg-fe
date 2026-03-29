import Button from "../atom/Button";
import AuthLayout from "../layouts/AuthLayout";
import InputField from "../molecule/InputField";

const LoginForm = () => {
  return (
    <AuthLayout>
      <div className="mt-12.5 w-100 flex flex-col">
        <div className="flex flex-col gap-2.5">
          <InputField label="Email" type="email" />
        </div>
        <div className="flex flex-col gap-2.5 mt-7.5">
          <InputField label="Password" type="password" />
        </div>
        <div className="mt-12.5 flex flex-col">
          <Button className="bg-purple w-full py-2 text-center rounded-full text-white text-base font-normal">
            Continue to Sign In
          </Button>
          <Button className="bg-abu w-full py-2 text-center mt-4 rounded-full text-navy text-base font-normal">
            Sign Up
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default LoginForm;
