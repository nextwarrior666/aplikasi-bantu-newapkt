import {
  useEffect,
  useState,
} from "react";

export default function useClock() {

  const [time, setTime] =
    useState("");

  useEffect(() => {

    const interval =
      setInterval(() => {

        const now =
          new Date();

        const formatted =
          now.toLocaleString(
            "id-ID",
            {
              timeZone:
                "Asia/Jakarta",
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }
          );

        setTime(formatted);

      }, 1000);

    return () =>
      clearInterval(interval);

  }, []);

  return time;
}