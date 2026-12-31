import { PageHead } from "@/components/iron/PageHead";
import { ScheduleCalendar } from "@/components/schedule/ScheduleCalendar";
import { schedule } from "@/lib/data/schedule";
import { trainers } from "@/lib/data/trainers";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Class Schedule",
  description:
    "Browse the Iron & Oak weekly timetable, strength, conditioning, mobility and endurance classes, and book your spot in seconds.",
  path: "/schedule",
});

const maxClass = Math.max(...schedule.map((s) => s.capacity));

export default function SchedulePage() {
  return (
    <div>
      <PageHead
        title="This week on the floor"
        description="Pick a day and tap a class. If it's full, join the waitlist and we'll text you when a spot opens."
        stamp={String(schedule.length)}
      >
        <p className="mt-4 text-lg text-bone">
          {schedule.length} classes, {trainers.length} coaches, never more than {maxClass} people in a room.
        </p>
      </PageHead>
      <div className="shell py-8 sm:py-12">
        <ScheduleCalendar />
      </div>
    </div>
  );
}
