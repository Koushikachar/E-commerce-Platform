"use client";

import AuthCard from "./auth-card";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema } from "@/app/types/login-schema";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";
import { useAction } from "next-safe-action/hooks";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { FormSuccess } from "./form-success";
import { FormError } from "./form-error";
import { newPasswordSchema } from "@/app/types/new-password-schema";
import { useForm } from "react-hook-form";
import { newPassword } from "@/server/action/new-password";
import { ResetSchema } from "@/app/types/reset-schema";
import { reset } from "@/server/action/password-reset";

export const ResetForm = () => {
  const form = useForm<z.infer<typeof ResetSchema>>({
    resolver: zodResolver(ResetSchema),
    defaultValues: {
      email: "",
    },
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { execute, status } = useAction(reset, {
    onSuccess(data) {
      setError("");
      setSuccess("");
      if (data?.data?.error) {
        setError(data.data.error);
      }
      if (data?.data?.success) {
        setSuccess(data.data.success);
      }
    },
  });
  const onSubmit = (values: z.infer<typeof ResetSchema>) => {
    execute(values);
  };
  return (
    <AuthCard
      cardTitle="Forgot your password"
      backButtonHref="/auth/login"
      backButtonLabel="Back to Login"
      showSocials
    >
      <div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="koushikachar25@gmail.com"
                        type="email"
                        disabled={status === "executing"}
                        autoComplete="email "
                      />
                    </FormControl>
                    <FormDescription />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormSuccess message={success} />
              <FormError message={error} />
              <Button size="sm" variant="link" asChild>
                <Link href="/auth/reset">Forget your password</Link>
              </Button>
            </div>
            <Button
              type="submit"
              className={cn(
                "w-full my-4",
                status === "executing" ? "animate-pluse" : ""
              )}
            >
              Reset Password
            </Button>
          </form>
        </Form>
      </div>
    </AuthCard>
  );
};

export default ResetForm;
