"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  UseFormRegister,
  UseFormSetValue,
  FieldErrors,
  Control,
  Controller,
} from "react-hook-form";
import { UserProfile } from "@/types";

interface InputFieldProps {
  label: string;
  name: keyof UserProfile;
  register?: UseFormRegister<UserProfile>;
  setValue?: UseFormSetValue<UserProfile>;
  control?: Control<UserProfile>;
  errors?: FieldErrors<UserProfile>;
  type?: "text" | "number" | "textarea" | "select";
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
}

export function InputField({
  label,
  name,
  register,
  setValue,
  control,
  errors,
  type = "text",
  placeholder,
  options,
  required = false,
}: InputFieldProps) {
  const error = errors?.[name];

  if (type === "select" && control && setValue) {
    return (
      <div className="space-y-2">
        <Label htmlFor={name}>
          {label} {required && <span className="text-destructive">*</span>}
        </Label>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Select
              onValueChange={(value) => {
                field.onChange(value);
                setValue(name, value);
              }}
              value={field.value as string}
            >
              <SelectTrigger id={name}>
                <SelectValue placeholder={placeholder || `Select ${label}`} />
              </SelectTrigger>
              <SelectContent>
                {options?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {error && (
          <p className="text-sm text-destructive">{error.message}</p>
        )}
      </div>
    );
  }

  if (type === "textarea" && register) {
    return (
      <div className="space-y-2">
        <Label htmlFor={name}>
          {label} {required && <span className="text-destructive">*</span>}
        </Label>
        <Textarea
          id={name}
          {...register(name)}
          placeholder={placeholder}
          className={error ? "border-destructive" : ""}
        />
        {error && (
          <p className="text-sm text-destructive">{error.message}</p>
        )}
      </div>
    );
  }

  if (register) {
    return (
      <div className="space-y-2">
        <Label htmlFor={name}>
          {label} {required && <span className="text-destructive">*</span>}
        </Label>
        <Input
          id={name}
          type={type}
          {...register(name, {
            valueAsNumber: type === "number",
          })}
          placeholder={placeholder}
          className={error ? "border-destructive" : ""}
        />
        {error && (
          <p className="text-sm text-destructive">{error.message}</p>
        )}
      </div>
    );
  }

  return null;
}

