import React from "react";
import { Form } from "@openedx/paragon";
import { StudioFieldMetadata } from "./types";

export function FieldErrors({ errors }: { errors?: string[] }) {
  if (!errors || errors.length === 0) {
    return null;
  }

  return (
    <>
      {errors.map((error, index) => (
        <Form.Control.Feedback key={String(index)} type="invalid">
          {error}
        </Form.Control.Feedback>
      ))}
    </>
  );
}

export function FieldHelp({ metadata }: { metadata?: StudioFieldMetadata }) {
  if (!metadata?.help) {
    return null;
  }

  return <Form.Text>{metadata.help}</Form.Text>;
}

/** Profile picker shown instead of the model fields when the operator routes LLM calls through ai-extensions. */
export function AIProfileField({
  errors,
  metadata,
  onChange,
  value,
}: {
  errors?: string[];
  metadata?: StudioFieldMetadata;
  onChange: (nextValue: string) => void;
  value: string;
}) {
  const choices = Array.isArray(metadata?.choices) ? metadata.choices : [];

  return (
    <Form.Group controlId="xb-field-edit-ai_profile" isInvalid={Boolean(errors?.length)}>
      <Form.Label>{metadata?.display_name || "ai_profile"}</Form.Label>
      <Form.Control
        as="select"
        value={value}
        onChange={(event: React.ChangeEvent<HTMLSelectElement>) => {
          onChange(event.target.value);
        }}
      >
        {choices.map((choice, index) => (
          <option key={String(index)} value={choice.value || ""}>
            {choice.display_name || choice.value || ""}
          </option>
        ))}
      </Form.Control>
      <FieldErrors errors={errors} />
      <FieldHelp metadata={metadata} />
    </Form.Group>
  );
}
