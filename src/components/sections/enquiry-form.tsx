"use client";

import { ArrowRight, Info } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, useSyncExternalStore, type FormEvent } from "react";

const inputFields = [
  { id: "enquiry-name", label: "Full name", type: "text", required: true },
  { id: "enquiry-email", label: "Email address", type: "email", required: true },
  { id: "enquiry-phone", label: "Phone number", type: "tel", required: false },
  { id: "enquiry-company", label: "Company name", type: "text", required: false },
] as const;

const validationOrder = ["enquiry-name", "enquiry-email", "enquiry-type", "enquiry-message"] as const;
const requiredErrors = {
  "enquiry-name": "Enter your full name.",
  "enquiry-email": "Enter your email address.",
  "enquiry-type": "Select an enquiry type.",
  "enquiry-message": "Enter a message about your enquiry.",
} satisfies Record<(typeof validationOrder)[number], string>;

const previewMessage = "The form is currently in preview mode. Your enquiry has not been sent. Please contact us directly using the available contact details.";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

type EnquiryOptions = readonly { value: string; label: string }[];
type SelectProps = {
  options: EnquiryOptions;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
};

function EnquirySelect({ options, selected = "", ...accessibility }: SelectProps & { selected?: string }) {
  return (
    <select key={selected} id="enquiry-type" required defaultValue={selected} {...accessibility}>
      <option value="" disabled>Select an enquiry type</option>
      {options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
    </select>
  );
}

function RoutedEnquirySelect(props: SelectProps) {
  const requested = useSearchParams().get("enquiry");
  const selected = props.options.find(({ value }) => value === requested)?.value;
  return <EnquirySelect {...props} selected={selected} />;
}

export function EnquiryForm({ options }: { options: EnquiryOptions }) {
  const ready = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validated, setValidated] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const nextErrors: Record<string, string> = {};
    for (const id of validationOrder) {
      const field = form.elements.namedItem(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (!field.value.trim()) {
        nextErrors[id] = requiredErrors[id];
      } else if (id === "enquiry-email" && field.validity.typeMismatch) {
        nextErrors[id] = "Enter a valid email address, such as name@example.com.";
      }
    }

    const firstInvalid = validationOrder.find((id) => nextErrors[id]);
    setErrors(nextErrors);
    setValidated(!firstInvalid);
    if (firstInvalid) {
      requestAnimationFrame(() => (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus());
    }
  }

  function clearFeedback(event: FormEvent<HTMLFormElement>) {
    const field = event.target as HTMLElement;
    if (validated) setValidated(false);
    if (errors[field.id]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field.id];
        return next;
      });
    }
  }

  function errorProps(id: string) {
    return {
      "aria-invalid": Boolean(errors[id]),
      "aria-describedby": errors[id] ? `${id}-error` : undefined,
    };
  }

  function errorText(id: string) {
    return errors[id] && <p className="field-error" id={`${id}-error`}>{errors[id]}</p>;
  }

  return (
    // Controls use IDs without names so native form serialization excludes their values.
    <form className="enquiry-form" aria-labelledby="enquiry-heading" aria-describedby="enquiry-notice" autoComplete="off" noValidate onSubmit={submit} onChange={clearFeedback}>
      <div className="enquiry-heading">
        <h2 id="enquiry-heading">Project enquiry</h2>
        <p>Tell us what you are planning and how you would like to be contacted.</p>
      </div>
      <div id="enquiry-notice" className="enquiry-notice">
        <Info size={18} aria-hidden="true" />
        <p><strong>Online submission is unavailable.</strong> Use the form to check your details, then call the office to discuss your enquiry.</p>
      </div>
      <div className="enquiry-fields">
        {inputFields.map(({ id, label, type, required }) => (
          <div className="form-field" key={id}>
            <label htmlFor={id}>{label} {!required && <span>(optional)</span>}</label>
            <input id={id} type={type} required={required} {...errorProps(id)} />
            {errorText(id)}
          </div>
        ))}
        <div className="form-field form-field-wide">
          <label htmlFor="enquiry-type">Enquiry type</label>
          <Suspense fallback={<EnquirySelect options={options} {...errorProps("enquiry-type")} />}>
            <RoutedEnquirySelect options={options} {...errorProps("enquiry-type")} />
          </Suspense>
          {errorText("enquiry-type")}
        </div>
        <div className="form-field form-field-wide">
          <label htmlFor="enquiry-message">Message</label>
          <textarea id="enquiry-message" rows={5} required {...errorProps("enquiry-message")} />
          {errorText("enquiry-message")}
        </div>
      </div>
      <noscript><p className="form-noscript">Enable JavaScript to check your entries in the preview form.</p></noscript>
      <button className="button button-primary" type="submit" disabled={!ready}>
        Submit enquiry <ArrowRight size={17} aria-hidden="true" />
      </button>
      <div role="status" className={validated ? "enquiry-notice form-result" : undefined}>
        {validated && <><Info size={18} aria-hidden="true" /><p>{previewMessage}</p></>}
      </div>
    </form>
  );
}
