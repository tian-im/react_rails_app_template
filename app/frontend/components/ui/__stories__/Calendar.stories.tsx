import type { Meta, StoryObj } from "@storybook/react";
import Calendar from "../Calendar";

const meta: Meta<typeof Calendar> = {
  title: "UI/Calendar",
  component: Calendar,
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Cally: Story = {
  render: () => (
    <Calendar
      variant="cally"
      className="bg-base-100 border border-base-300 shadow-lg rounded-box"
    >
      <div className="p-4 text-center">
        <p className="text-lg font-bold">January 2026</p>
        <div className="grid grid-cols-7 gap-1 mt-4">
          <span className="text-xs font-bold">Su</span>
          <span className="text-xs font-bold">Mo</span>
          <span className="text-xs font-bold">Tu</span>
          <span className="text-xs font-bold">We</span>
          <span className="text-xs font-bold">Th</span>
          <span className="text-xs font-bold">Fr</span>
          <span className="text-xs font-bold">Sa</span>
          {Array.from({ length: 31 }, (_, i) => (
            <span
              key={i}
              className="p-1 rounded hover:bg-base-300 cursor-pointer text-sm"
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>
    </Calendar>
  ),
};

export const ReactDayPicker: Story = {
  render: () => (
    <Calendar
      variant="react-day-picker"
      className="bg-base-100 border border-base-300 shadow-lg rounded-box"
    >
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <button className="btn btn-ghost btn-sm">
            <svg
              className="fill-current size-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path fill="currentColor" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
          <span className="font-bold">January 2026</span>
          <button className="btn btn-ghost btn-sm">
            <svg
              className="fill-current size-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path fill="currentColor" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr>
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <th key={d} className="text-xs font-bold p-1">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }, (_, week) => (
              <tr key={week}>
                {Array.from({ length: 7 }, (_, day) => {
                  const dayNum = week * 7 + day - 3;
                  return (
                    <td
                      key={day}
                      className={`p-1 text-center text-sm rounded hover:bg-base-300 cursor-pointer ${dayNum > 0 && dayNum <= 31 ? "" : "text-base-content/30"}`}
                    >
                      {dayNum > 0 && dayNum <= 31 ? dayNum : ""}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Calendar>
  ),
};

export const VanillaCalendar: Story = {
  render: () => (
    <Calendar
      variant="vc"
      className="bg-base-100 border border-base-300 shadow-lg rounded-box p-4"
    >
      <div className="text-center">
        <p className="text-lg font-bold mb-4">January 2026</p>
        <div className="grid grid-cols-7 gap-1">
          <span className="text-xs font-bold">Su</span>
          <span className="text-xs font-bold">Mo</span>
          <span className="text-xs font-bold">Tu</span>
          <span className="text-xs font-bold">We</span>
          <span className="text-xs font-bold">Th</span>
          <span className="text-xs font-bold">Fr</span>
          <span className="text-xs font-bold">Sa</span>
          {Array.from({ length: 31 }, (_, i) => (
            <span
              key={i}
              className="p-1 rounded hover:bg-base-300 cursor-pointer text-sm"
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>
    </Calendar>
  ),
};

export const NativeDateInput: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-sm">Native HTML date input styled with daisyUI:</p>
      <input type="date" className="input input-bordered" />
    </div>
  ),
};
