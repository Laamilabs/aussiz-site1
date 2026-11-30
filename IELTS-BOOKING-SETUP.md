# IELTS dates and booking requests

## Manage dates in Sanity

Manage dates in the hosted Studio at [aussiz.sanity.studio](https://aussiz.sanity.studio/). For local Studio development, run `npm run dev` from `studio`. Publish an **IELTS exam date** document for each test date. Set its date, one or both available test types (Academic and General Training), its delivery format, and availability. Choose **IOC** for IELTS on Computer or **IOC/P** for IELTS on Computer and Writing on Paper. Existing dates need a format selected in the Studio. Only published dates appear on the website. Set a date to **Fully booked** or **Cancelled** to remove its selectable state; past dates remain visible when visitors browse back but cannot be selected. Published updates appear on the website within about five minutes.

The Studio and website use project `ky6i3wky` / dataset `production`. Add the website origin to this Sanity project's CORS origins if requests are blocked. Public published content is read without a token. If the dataset is private, set a read-only Sanity token in `SANITY_API_READ_TOKEN` on the website server; do not add it to a `NEXT_PUBLIC_` variable.

## Configure EmailJS

Copy `.env.example` to `.env.local` in the website project and fill in the EmailJS service ID, template ID, and public key. The contact form sends `applicant_name`, `applicant_email`, `applicant_phone`, `requested_service`, and `message`. Paste the HTML from [`emailjs/contact-request-template.html`](emailjs/contact-request-template.html) into the EmailJS template content. In the EmailJS dashboard, set the recipient to your enquiries inbox, use a subject such as `New website enquiry`, and set Reply To to `{{applicant_email}}`. The template also supports the IELTS booking request fields below, so one template ID can serve both forms:

- `applicant_name`
- `applicant_email`
- `applicant_phone`
- `exam_date` (IELTS date requests)
- `exam_format` (IOC or IOC/P delivery format)
- `exam_type` (IELTS date requests)
- `available_test_type` (IELTS date requests)
- `preferred_session` (IELTS date requests)
- `requested_service` (general contact requests)
- `message`

Use conditional content or safe defaults for fields that do not apply to each form. The contact template displays a service enquiry when `requested_service` is supplied, and exam details when `exam_date` is supplied. The visitor is requesting a date; this does not reserve a seat or confirm an exam registration. Aussiz staff follow up to complete the booking. Restart the website after changing environment variables.
