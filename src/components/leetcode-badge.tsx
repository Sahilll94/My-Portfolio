import Image from "next/image";
import AchievementBadge from "@/components/achievement-badge";

type BadgeProps = {
  image: string;
  date: string;
  days?: number;
};

const monthFormat = new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" });

export default function LeetCodeBadge({ image, date, days }: BadgeProps) {
  const month = monthFormat.format(new Date(date));
  const year = date.slice(0, 4);
  const title = days ? `${days} Days Badge ${year}` : `${month} LeetCoding Challenge ${year}`;

  return (
    <AchievementBadge
      issuer="LeetCode"
      title={title}
      image={image}
      date={date}
      label={days ? `${days} days` : month.slice(0, 3)}
      dateLabel={year}
    >
      <Image src={image} alt="" width={64} height={64} className="size-full object-contain" />
    </AchievementBadge>
  );
}
