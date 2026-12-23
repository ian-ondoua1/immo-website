"use server";

import { formValues, type ContactState } from "@/lib/form-state";
import { sendMail } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { contactSchema, firstErrors } from "@/lib/validation";

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = formValues(formData, ["nom", "telephone", "message"]);

  if (formData.get("website")) return { status: "success" };

  if (!rateLimit(`contact:${await clientIp()}`, 5, 10 * 60_000)) {
    return { status: "error", formError: "rateLimited", values };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "error", fieldErrors: firstErrors(parsed.error), values };
  }

  const { nom, telephone, message } = parsed.data;
  try {
    await sendMail({
      subject: `Message du site : ${nom}`,
      text: [`Nom : ${nom}`, `Téléphone : ${telephone}`, "", message].join("\n"),
    });
  } catch (error) {
    console.error(error);
    return { status: "error", formError: "sendFailed", values };
  }

  return { status: "success" };
}
