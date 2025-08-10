"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export default function SignUp() {
  const methods = useForm();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  //Send Data to the Server
  const onSubmit = async (data) => {
    console.log(data);
  };
  return (
    <>
      <div className="max-w-2xl mx-auto text-center mt-1 mb-12">
        <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-2 pb-4 relative">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
            Sign Up Your Account
          </span>
          <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></span>
        </h1>
        <p className="text-lg mb-8">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam
          similique libero
        </p>
      </div>
      <div>
        <FormContainer>
          <Form onSubmit={handleSubmit(onSubmit)} double={true}>
            <div className="mb-3">
              <ACSInputForm
                label={"Name"}
                type={"text"}
                register={register("name")}
                placeholder={"Write Your Name"}
                errors={errors?.name?.message}
              />
            </div>
            <div>
              <ACSInputForm
                label={"Email"}
                type={"email"}
                register={register("email")}
                placeholder={"Write Your email"}
                errors={errors?.email?.message}
              />
            </div>
            <div className="mt-3">
              <ACSInputForm
                label={"Password"}
                type={"password"}
                register={register("password")}
                placeholder={"********"}
                errors={errors?.password?.message}
              />
            </div>
            <FormSubmit />
          </Form>
        </FormContainer>
      </div>
    </>
  );
}
