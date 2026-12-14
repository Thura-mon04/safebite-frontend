import { InfoIcon } from "@/components/icons/InfoIcon";

/**
 * Shows which label fields the backend marked as unreadable. The list is
 * evidence for the partial-coverage state; it does not imply the readable
 * fields are verified or complete.
 */
export const PartialCoverageNotice = ({ fields }: { fields: string[] }) => {
  return (
    <section
      role="status"
      className="border-y border-text/10 py-3 text-[13px] leading-5 text-text/80"
    >
      <div className="flex gap-2.5">
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <div className="min-w-0">
          <p>
            Label အချက်အလက်အချို့ကို မဖတ်နိုင်ပါ။ ဖတ်ရသည့် အချက်အလက်များကိုသာ
            ပြထားပါသည်။
          </p>
          {fields.length > 0 && (
            <div className="mt-2">
              <p className="font-semibold text-text">မဖတ်နိုင်သော အချက်များ</p>
              <ul role="list" className="mt-1 space-y-1">
                {fields.map((field, index) => (
                  <li
                    key={`${field}-${index}`}
                    className="wrap-break-word before:mr-2 before:text-primary before:content-['•']"
                  >
                    {field}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
