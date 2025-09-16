'use client';

import { useForm, FieldValues, ControllerRenderProps } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { FormFieldConfig } from '@/types/config';
import { cn } from '@/lib/utils';

interface DynamicFormProps {
  fields: FormFieldConfig[];
  onSubmit: (data: FieldValues) => void;
  defaultValues?: Record<string, unknown>;
  isLoading?: boolean;
  submitLabel?: string;
  className?: string;
  validationSchema?: z.ZodSchema<FieldValues>;
}

/**
 * Dynamic form component that renders form fields based on configuration
 * Supports various field types with validation and customization
 */
export function DynamicForm({
  fields,
  onSubmit,
  defaultValues = {},
  isLoading = false,
  submitLabel = 'Submit',
  className,
  validationSchema,
}: DynamicFormProps) {
  // Generate validation schema from field configurations if not provided
  const schema = validationSchema || generateValidationSchema(fields);

  const form = useForm<FieldValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const handleSubmit = (data: FieldValues) => {
    onSubmit(data);
  };

  const renderField = (field: FormFieldConfig) => {
    if (field.hidden) return null;

    return (
      <FormField
        key={field.key}
        control={form.control}
        name={field.key}
        render={({ field: formField }) => (
          <FormItem>
            <FormLabel>{field.label}</FormLabel>
            <FormControl>{renderFieldInput(field, formField)}</FormControl>
            {field.description && (
              <FormDescription>{field.description}</FormDescription>
            )}
            <FormMessage />
          </FormItem>
        )}
      />
    );
  };

  const renderFieldInput = (
    fieldConfig: FormFieldConfig,
    formField: ControllerRenderProps<FieldValues, string>
  ) => {
    const commonProps = {
      ...formField,
      disabled: fieldConfig.disabled || isLoading,
      placeholder: fieldConfig.placeholder,
    };

    switch (fieldConfig.type) {
      case 'text':
      case 'email':
      case 'password':
        return <Input {...commonProps} type={fieldConfig.type} />;

      case 'number':
        return (
          <Input
            {...commonProps}
            type="number"
            min={fieldConfig.validation?.min}
            max={fieldConfig.validation?.max}
          />
        );

      case 'textarea':
        return <Textarea {...commonProps} rows={4} />;

      case 'select':
        return (
          <Select
            onValueChange={formField.onChange}
            defaultValue={formField.value}
            disabled={commonProps.disabled}
          >
            <SelectTrigger>
              <SelectValue placeholder={fieldConfig.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {fieldConfig.options?.map(option => (
                <SelectItem key={option.value} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'checkbox':
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={formField.value}
              onCheckedChange={formField.onChange}
              disabled={commonProps.disabled}
            />
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {fieldConfig.label}
            </label>
          </div>
        );

      case 'date':
        return <Input {...commonProps} type="date" />;

      case 'file':
        return <Input {...commonProps} type="file" />;

      default:
        return <Input {...commonProps} type="text" />;
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className={cn('space-y-6', className)}
      >
        <div className="grid gap-4">{fields.map(renderField)}</div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? 'Loading...' : submitLabel}
        </Button>
      </form>
    </Form>
  );
}

/**
 * Generate Zod validation schema from field configurations
 * @param fields - Array of form field configurations
 * @returns Zod schema object
 */
function generateValidationSchema(
  fields: FormFieldConfig[]
): z.ZodSchema<FieldValues> {
  const schemaFields: Record<string, z.ZodTypeAny> = {};

  fields.forEach(field => {
    let fieldSchema: z.ZodTypeAny;

    // Base schema based on field type
    switch (field.type) {
      case 'email':
        fieldSchema = z.string().email('Invalid email address');
        break;
      case 'number':
        fieldSchema = z.coerce.number();
        if (field.validation?.min !== undefined) {
          fieldSchema = (fieldSchema as z.ZodNumber).min(field.validation.min);
        }
        if (field.validation?.max !== undefined) {
          fieldSchema = (fieldSchema as z.ZodNumber).max(field.validation.max);
        }
        break;
      case 'checkbox':
        fieldSchema = z.boolean();
        break;
      case 'date':
        fieldSchema = z.string().refine(date => !isNaN(Date.parse(date)), {
          message: 'Invalid date format',
        });
        break;
      default:
        fieldSchema = z.string();
        if (field.validation?.min !== undefined) {
          fieldSchema = (fieldSchema as z.ZodString).min(field.validation.min);
        }
        if (field.validation?.max !== undefined) {
          fieldSchema = (fieldSchema as z.ZodString).max(field.validation.max);
        }
        if (field.validation?.pattern) {
          fieldSchema = (fieldSchema as z.ZodString).regex(
            new RegExp(field.validation.pattern),
            field.validation.message || 'Invalid format'
          );
        }
        break;
    }

    // Apply required validation
    if (!field.required) {
      fieldSchema = fieldSchema.optional();
    }

    schemaFields[field.key] = fieldSchema;
  });

  return z.object(schemaFields);
}
