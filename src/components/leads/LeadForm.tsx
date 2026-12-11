import { useState } from 'react'
import type { FormEvent } from 'react'
import { CalendarClock } from 'lucide-react'
import { useLeadStore } from '../../store'
import type { LeadPriority, LeadSource, NewLeadInput } from '../../types'
import { isValidDateTime, toDateTimeLocal } from '../../utils'
import { Button } from '../ui/Button'
import { SelectInput } from '../ui/SelectInput'
import { TextInput } from '../ui/TextInput'

type LeadFormProps = {
  onAddLead: (lead: NewLeadInput) => void
}

type LeadFormErrors = Partial<Record<keyof NewLeadInput, string>>

const MIN_VALUE = 1_000_000

function createInitialForm(): NewLeadInput {
  return {
    name: '',
    company: '',
    service: '',
    source: 'instagram',
    priority: 'medium',
    value: 25_000_000,
    followUpAt: toDateTimeLocal(new Date()),
  }
}

const sourceOptions = [
  { label: 'اینستاگرام', value: 'instagram' },
  { label: 'وب‌سایت', value: 'website' },
  { label: 'معرفی', value: 'referral' },
  { label: 'تماس تلفنی', value: 'phone' },
]

const priorityOptions = [
  { label: 'اولویت کم', value: 'low' },
  { label: 'اولویت متوسط', value: 'medium' },
  { label: 'اولویت بالا', value: 'high' },
]

export function LeadForm({ onAddLead }: LeadFormProps) {
  const showToast = useLeadStore((state) => state.showToast)
  const [errors, setErrors] = useState<LeadFormErrors>({})
  const [form, setForm] = useState<NewLeadInput>(createInitialForm)

  function validateForm() {
    const nextErrors: LeadFormErrors = {}

    if (form.name.trim().length < 2) {
      nextErrors.name = 'نام مشتری باید حداقل ۲ کاراکتر باشد.'
    }

    if (!form.company.trim()) {
      nextErrors.company = 'نام شرکت یا کسب‌وکار را وارد کن.'
    }

    if (!form.service.trim()) {
      nextErrors.service = 'خدمت مورد نیاز را وارد کن.'
    }

    if (!isValidDateTime(form.followUpAt)) {
      nextErrors.followUpAt = 'زمان پیگیری بعدی را مشخص کن.'
    }

    if (!Number.isFinite(form.value) || form.value < MIN_VALUE) {
      nextErrors.value = 'ارزش فرصت باید حداقل ۱,۰۰۰,۰۰۰ تومان باشد.'
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!validateForm()) {
      showToast({
        message: 'لطفاً خطاهای فرم را بررسی و کامل کن.',
        title: 'فرم کامل نیست',
        type: 'error',
      })
      return
    }

    onAddLead({
      ...form,
      name: form.name.trim(),
      company: form.company.trim(),
      service: form.service.trim(),
    })

    setErrors({})
    setForm(createInitialForm())
  }

  return (
    <form
      className="glass-card space-y-4 p-5"
      noValidate
      onSubmit={handleSubmit}
    >
      <div>
        <h2 className="text-base font-bold text-slate-900">ثبت فرصت جدید</h2>
        <p className="mt-1 text-sm leading-6 text-slate-500">
          اطلاعات را کامل وارد کن تا پیگیری بعدی از دست نرود.
        </p>
      </div>

      <TextInput
        error={errors.name}
        label="نام مشتری"
        name="name"
        placeholder="مثلاً مهسا رحیمی"
        value={form.name}
        onChange={(event) => setForm({ ...form, name: event.target.value })}
      />

      <TextInput
        error={errors.company}
        label="نام شرکت"
        name="company"
        placeholder="مثلاً کلینیک آرامیس"
        value={form.company}
        onChange={(event) => setForm({ ...form, company: event.target.value })}
      />

      <TextInput
        error={errors.service}
        label="خدمت مورد نیاز"
        name="service"
        placeholder="مثلاً طراحی سایت رزرو نوبت"
        value={form.service}
        onChange={(event) => setForm({ ...form, service: event.target.value })}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <SelectInput
          label="مسیر ورود"
          name="source"
          options={sourceOptions}
          value={form.source}
          onChange={(event) =>
            setForm({ ...form, source: event.target.value as LeadSource })
          }
        />

        <SelectInput
          label="اولویت"
          name="priority"
          options={priorityOptions}
          value={form.priority}
          onChange={(event) =>
            setForm({ ...form, priority: event.target.value as LeadPriority })
          }
        />
      </div>

      <TextInput
        error={errors.followUpAt}
        label="زمان پیگیری بعدی"
        name="followUpAt"
        type="datetime-local"
        value={form.followUpAt}
        onChange={(event) =>
          setForm({ ...form, followUpAt: event.target.value })
        }
      />

      <TextInput
        error={errors.value}
        label="ارزش تقریبی فرصت (تومان)"
        min={0}
        name="value"
        step={1_000_000}
        type="number"
        value={form.value}
        onChange={(event) =>
          setForm({ ...form, value: Number(event.target.value) })
        }
      />

      <Button className="w-full" type="submit">
        <CalendarClock size={17} />
        افزودن فرصت
      </Button>
    </form>
  )
}
