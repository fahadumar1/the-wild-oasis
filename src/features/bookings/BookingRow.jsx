import { format, isToday } from "date-fns";
import Tag from "../../ui/Tag";
import Table from "../../ui/Table";
import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";

const statusToTagName = {
  unconfirmed: "blue",
  "checked-in": "green",
  "checked-out": "silver",
};

const BookingRow = ({
  booking: {
    start_date,
    end_date,
    numNights,
    total_price,
    status,
    guests: { full_name: guestName, email_address },
    cabins: { name: cabinName },
  },
}) => (
  <Table.Row>
    <div className="font-[Sono] text-base font-semibold text-gray-600">
      {cabinName}
    </div>

    <div className="flex flex-col gap-[0.2rem]">
      <span className="text-base font-medium">{guestName}</span>
      <span className="text-sm text-gray-500">{email_address}</span>
    </div>

    <div className="flex flex-col gap-[0.2rem]">
      <span className="text-base font-medium">
        {isToday(new Date(start_date))
          ? "Today"
          : formatDistanceFromNow(start_date)}
        &rarr; {numNights} night stay
      </span>
      <span className="text-sm text-gray-500">
        {format(new Date(start_date), "MMM dd yyyy")} &mdash;{" "}
        {format(new Date(end_date), "MMM dd yyyy")}
      </span>
    </div>

    <Tag type={statusToTagName[status]}>{status.replace("-", " ")}</Tag>

    <div className="font-[Sono] text-base font-medium">
      {formatCurrency(total_price)}
    </div>
  </Table.Row>
);

export default BookingRow;
