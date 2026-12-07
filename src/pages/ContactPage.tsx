import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { site } from '../config/site';
import { noticeNeeded, type DetailedLine } from '../context/basket';
import { useBasket } from '../context/BasketContext';
import { findProduct } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';
import { daysFromNow, prettyDate } from '../lib/dates';
import { emptyForm, slots, validate, type EnquiryForm, type EnquiryType, type Errors } from '../lib/enquiry';
import { money } from '../lib/format';

const types: { value: EnquiryType; label: string }[] = [
  { value: 'order', label: 'Collect an order' },
  { value: 'cake', label: 'Plan a cake' },
  { value: 'question', label: 'Ask a question' },
];

const CAKE_NOTICE = 3;

interface Receipt {
  type: EnquiryType;
  form: EnquiryForm;
  lines: DetailedLine[];
  total: number;
}

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-sm text-cocoa">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-terracotta">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactPage() {
  usePageTitle('Contact and orders');
  const [params, setParams] = useSearchParams();
  const type = types.find((t) => t.value === params.get('type'))?.value ?? 'question';
  const about = findProduct(params.get('about') ?? undefined);
  const { lines, total, dispatch, setOpen } = useBasket();

  const [form, setForm] = useState<EnquiryForm>(() => ({ ...emptyForm, message: about ? `I’d like to ask about the ${about.name}. ` : '' }));
  const [errors, setErrors] = useState<Errors>({});
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const notice = type === 'order' ? noticeNeeded(lines) : Math.max(CAKE_NOTICE, about?.notice ?? 0);

  const bind = (key: keyof EnquiryForm) => ({
    id: key,
    name: key,
    value: form[key],
    className: 'field',
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      const { value } = e.target;
      setForm((f) => ({ ...f, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(type, form, { basketEmpty: lines.length === 0, notice });
    setErrors(found);
    const firstBad = Object.keys(form).find((k) => found[k as keyof EnquiryForm]);
    if (firstBad) formRef.current?.querySelector<HTMLElement>(`#${firstBad}`)?.focus();
    if (Object.keys(found).length) return;
    // Demo only: nothing leaves the browser. Connect a form service or API here.
    setReceipt({ type, form, lines: type === 'order' ? lines : [], total });
    if (type === 'order') dispatch({ type: 'clear' });
    setForm(emptyForm);
    window.scrollTo({ top: 0 });
  };

  if (receipt) return <Confirmation receipt={receipt} onReset={() => setReceipt(null)} />;

  return (
    <div className="wrap grid gap-14 pt-8 pb-24 lg:grid-cols-[1.35fr_1fr] lg:gap-24 lg:pt-14">
      <div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl">What can we bake you?</h1>
        <div role="group" aria-label="What is this about?" className="mt-8 grid gap-1 rounded-3xl bg-dough p-1.5 sm:grid-cols-3">
          {types.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={t.value === type}
              onClick={() => {
                setErrors({});
                setParams({ type: t.value }, { replace: true });
              }}
              className={`min-h-12 rounded-[1.2rem] px-4 font-semibold transition-colors duration-300 ${t.value === type ? 'bg-crust text-flour' : 'hover:bg-honey'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form ref={formRef} onSubmit={submit} noValidate className="mt-8 space-y-6">
          {type === 'order' && (
            <section aria-label="Order summary" className="rounded-3xl bg-flour p-6">
              {lines.length ? (
                <>
                  <ul className="space-y-2">
                    {lines.map((l) => (
                      <li key={`${l.slug}-${l.option}`} className="flex justify-between gap-4">
                        <span>
                          {l.qty} × {l.product.name}, <span className="text-cocoa">{l.optionName}</span>
                        </span>
                        <span className="tabular-nums">{money(l.total)}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex justify-between border-t border-crust/15 pt-4 font-semibold">
                    <span>Estimate, pay when you collect</span>
                    <span className="tabular-nums">{money(total)}</span>
                  </p>
                  <button type="button" onClick={() => setOpen(true)} className="link mt-3">
                    Edit order
                  </button>
                </>
              ) : (
                <p>
                  Your order is empty.{' '}
                  <Link to="/menu" className="link">
                    Choose from the menu
                  </Link>
                </p>
              )}
              {errors.basket && !lines.length && (
                <p role="alert" className="mt-3 text-sm font-semibold text-terracotta">
                  {errors.basket}
                </p>
              )}
            </section>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="name" label="Name" error={errors.name}>
              <input {...bind('name')} autoComplete="name" />
            </Field>
            <Field id="email" label="Email" error={errors.email}>
              <input {...bind('email')} type="email" autoComplete="email" />
            </Field>
          </div>

          {type !== 'question' && (
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="date" label={type === 'order' ? 'Collection date' : 'Date of the event'} error={errors.date} hint={`${notice === 1 ? 'One day’s' : `${notice} days’`} notice. Closed Mondays.`}>
                <input {...bind('date')} type="date" min={daysFromNow(notice)} />
              </Field>
              {type === 'order' ? (
                <Field id="slot" label="Collection time" error={errors.slot}>
                  <select {...bind('slot')}>
                    <option value="">Choose a time</option>
                    {slots.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
              ) : (
                <Field id="guests" label="Guests" error={errors.guests}>
                  <input {...bind('guests')} type="number" min={1} inputMode="numeric" />
                </Field>
              )}
            </div>
          )}

          <Field id="phone" label="Phone (optional)">
            <input {...bind('phone')} type="tel" autoComplete="tel" />
          </Field>
          <Field
            id="message"
            label={type === 'cake' ? 'Tell us about the cake' : type === 'order' ? 'Anything we should know? (optional)' : 'Your question'}
            error={errors.message}
          >
            <textarea
              {...bind('message')}
              rows={5}
              placeholder={type === 'cake' ? 'Who it’s for, flavours they love, allergies, a colour or a theme' : undefined}
            />
          </Field>

          <div className="flex flex-wrap items-center gap-5">
            <button type="submit" className="btn btn-main px-9">
              {type === 'order' ? 'Request this order' : type === 'cake' ? 'Send cake enquiry' : 'Send question'}
            </button>
            <p className="max-w-xs text-sm text-cocoa">Demo form. Nothing you type is sent or stored.</p>
          </div>
        </form>
      </div>

      <aside className="space-y-10 self-start rounded-[2rem] bg-crust p-8 text-flour sm:p-10 lg:sticky lg:top-28">
        <section>
          <h2 className="text-2xl text-honey">Opening hours</h2>
          <dl className="mt-4 space-y-2">
            {site.hours.map((h) => (
              <div key={h.days} className="flex flex-wrap justify-between gap-x-4">
                <dt>{h.days}</dt>
                <dd className="text-flour/80 tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="text-2xl text-honey">The bakehouse</h2>
          <address className="mt-4 space-y-1 not-italic">
            {site.address.slice(1).map((l) => (
              <p key={l}>{l}</p>
            ))}
            <p className="pt-3">{site.phone}</p>
            <p className="break-words">{site.email}</p>
          </address>
          <p className="mt-4 text-sm text-flour/70">These are placeholders. A live site would show the bakery’s real details and a map.</p>
        </section>
      </aside>
    </div>
  );
}

function Confirmation({ receipt, onReset }: { receipt: Receipt; onReset: () => void }) {
  const { form, type, lines, total } = receipt;
  const rows = [
    ['Name', form.name],
    ['Email', form.email],
    ...(form.phone ? [['Phone', form.phone]] : []),
    ...(type !== 'question' ? [[type === 'order' ? 'Collect' : 'Event', `${prettyDate(form.date)}${type === 'order' ? `, ${form.slot}` : `, ${form.guests} guests`}`]] : []),
    ...(form.message ? [['Message', form.message]] : []),
  ];
  return (
    <div className="wrap max-w-3xl pt-10 pb-24 lg:pt-20" role="status">
      <h1 className="text-5xl sm:text-6xl">That’s all we’d need, {form.name.trim().split(' ')[0]}</h1>
      <p className="mt-6 text-lg text-cocoa">
        This is a demo, so your enquiry has not been sent. On a live site it would reach the bakery now, and you would get a reply to confirm it. Here is what they would see.
      </p>
      <div className="mt-8 rounded-3xl bg-flour p-6 sm:p-8">
        {lines.length > 0 && (
          <ul className="mb-5 space-y-2 border-b border-crust/15 pb-5">
            {lines.map((l) => (
              <li key={`${l.slug}-${l.option}`} className="flex justify-between gap-4">
                <span>
                  {l.qty} × {l.product.name}, {l.optionName}
                </span>
                <span className="tabular-nums">{money(l.total)}</span>
              </li>
            ))}
            <li className="flex justify-between pt-2 font-semibold">
              <span>Estimate</span>
              <span className="tabular-nums">{money(total)}</span>
            </li>
          </ul>
        )}
        <dl className="space-y-3">
          {rows.map(([label, value]) => (
            <div key={label} className="grid gap-x-4 sm:grid-cols-[7rem_1fr]">
              <dt className="text-cocoa">{label}</dt>
              <dd className="font-medium break-words whitespace-pre-wrap">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/menu" className="btn btn-main">
          Back to the menu
        </Link>
        <button type="button" onClick={onReset} className="btn btn-line">
          Start another enquiry
        </button>
      </div>
    </div>
  );
}
