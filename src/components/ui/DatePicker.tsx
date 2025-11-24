import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Button,
  Grid,
  Text,
  HStack,
  IconButton,
  VStack,
} from "@chakra-ui/react";
import { FaChevronLeft, FaChevronRight, FaCalendar } from "react-icons/fa";

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface DatepickerProps {
  mode?: "single" | "range";
  value?: Date;
  rangeValue?: DateRange;
  onChange?: (date: Date) => void;
  onRangeChange?: (range: DateRange) => void;
  minDate?: Date;
  maxDate?: Date;
}

const Datepicker: React.FC<DatepickerProps> = ({
  mode = "single",
  value,
  rangeValue,
  onChange,
  onRangeChange,
  minDate,
  maxDate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(value || new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(value);
  const [selectedRange, setSelectedRange] = useState<DateRange>(
    rangeValue || { start: null, end: null }
  );
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  /** wrapperRef for click-outside close */
  const wrapperRef = useRef<HTMLDivElement>(null);

  /** click-outside effect */
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days: (number | null)[] = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  /** normalize dates to allow selecting today when minDate=today */
  const normalize = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate());

  const isDateDisabled = (day: number) => {
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );

    if (minDate && normalize(date) < normalize(minDate)) return true;
    if (maxDate && normalize(date) > normalize(maxDate)) return true;

    return false;
  };

  const isDateSelected = (day: number) => {
    if (mode === "single") {
      if (!selectedDate) return false;
      return (
        selectedDate.getDate() === day &&
        selectedDate.getMonth() === currentMonth.getMonth() &&
        selectedDate.getFullYear() === currentMonth.getFullYear()
      );
    } else {
      if (!selectedRange.start) return false;

      const isSameAsStart =
        selectedRange.start.getDate() === day &&
        selectedRange.start.getMonth() === currentMonth.getMonth() &&
        selectedRange.start.getFullYear() === currentMonth.getFullYear();

      const isSameAsEnd =
        selectedRange.end &&
        selectedRange.end.getDate() === day &&
        selectedRange.end.getMonth() === currentMonth.getMonth() &&
        selectedRange.end.getFullYear() === currentMonth.getFullYear();

      return isSameAsStart || isSameAsEnd;
    }
  };

  /** supports cross-month range calculation */
  const isDateInRange = (day: number) => {
    if (mode !== "range" || !selectedRange.start) return false;

    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    const endDate = selectedRange.end || hoverDate;

    if (!endDate) return false;

    return (
      date.getTime() >
        Math.min(selectedRange.start.getTime(), endDate.getTime()) &&
      date.getTime() <
        Math.max(selectedRange.start.getTime(), endDate.getTime())
    );
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      today.getDate() === day &&
      today.getMonth() === currentMonth.getMonth() &&
      today.getFullYear() === currentMonth.getFullYear()
    );
  };

  const handleDateClick = (day: number) => {
    if (isDateDisabled(day)) return;

    const newDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );

    if (mode === "single") {
      setSelectedDate(newDate);
      onChange?.(newDate);
      setIsOpen(false);
    } else {
      if (!selectedRange.start || selectedRange.end) {
        // start new range
        setSelectedRange({ start: newDate, end: null });
      } else {
        // complete range, allow cross-month end selection
        const start = selectedRange.start;
        const ordered =
          start <= newDate
            ? { start, end: newDate }
            : { start: newDate, end: start };

        setSelectedRange(ordered);
        onRangeChange?.(ordered);
        setIsOpen(false);
      }
    }
  };

  const handleDateHover = (day: number | null) => {
    if (mode !== "range" || !day) {
      setHoverDate(null);
      return;
    }

    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    setHoverDate(date);
  };

  const navigateMonth = (direction: "prev" | "next") => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(
      currentMonth.getMonth() + (direction === "next" ? 1 : -1)
    );
    setCurrentMonth(newMonth);
  };

  const formatDate = (date: Date | undefined | null) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getDisplayText = () => {
    if (mode === "single") {
      return selectedDate ? formatDate(selectedDate) : "Select date";
    } else {
      if (!selectedRange.start && !selectedRange.end)
        return "Select date range";
      return `${formatDate(selectedRange.start)} - ${
        formatDate(selectedRange.end) || "..."
      }`;
    }
  };

  return (
    <Box ref={wrapperRef} position="relative" width="300px">
      {/* Updated: better hover and placeholder contrast */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        width="100%"
        justifyContent="space-between"
        bg="white"
        borderColor="gray.300"
        color="gray.700"
        _hover={{ bg: "gray.50" }}
        variant="outline"
      >
        <Text
          color={selectedDate || selectedRange.start ? "gray.800" : "gray.500"}
        >
          {getDisplayText()}
        </Text>
        <FaCalendar size={18} />
      </Button>

      {isOpen && (
        <Box
          position="absolute"
          top="calc(100% + 8px)"
          left="0"
          zIndex="1000"
          bg="gray.50"
          border="1px solid"
          borderColor="gray.300"
          borderRadius="md"
          boxShadow="lg"
          p={4}
          width="300px"
        >
          <VStack gap={4} align="stretch">
            <HStack justify="space-between" align="center">
              <IconButton
                aria-label="Previous month"
                onClick={() => navigateMonth("prev")}
                size="sm"
                variant="ghost"
              >
                <FaChevronLeft size={18} />
              </IconButton>

              <Text fontWeight="semibold" fontSize="md">
                {monthNames[currentMonth.getMonth()]}{" "}
                {currentMonth.getFullYear()}
              </Text>

              <IconButton
                aria-label="Next month"
                onClick={() => navigateMonth("next")}
                size="sm"
                variant="ghost"
              >
                <FaChevronRight size={18} />
              </IconButton>
            </HStack>

            <Grid templateColumns="repeat(7, 1fr)" gap={1}>
              {daysOfWeek.map((day) => (
                <Box
                  key={day}
                  textAlign="center"
                  fontSize="xs"
                  fontWeight="semibold"
                  color="gray.600"
                  py={1}
                >
                  {day}
                </Box>
              ))}

              {generateCalendarDays().map((day, index) => {
                const isSelected = day && isDateSelected(day);
                const isInRange = day && isDateInRange(day);
                const isDisabled = day && isDateDisabled(day);
                const isTodayDate = day && isToday(day);

                return (
                  <Box
                    key={index}
                    textAlign="center"
                    py={2}
                    cursor={day && !isDisabled ? "pointer" : "default"}
                    borderRadius="full"
                    bg={
                      isSelected
                        ? "blue.600"
                        : isTodayDate
                        ? "blue.200"
                        : isInRange
                        ? "blue.100"
                        : "transparent"
                    }
                    color={
                      isSelected
                        ? "white"
                        : isTodayDate
                        ? "blue.800"
                        : isDisabled
                        ? "gray.300"
                        : isInRange
                        ? "blue.700"
                        : "gray.800"
                    }
                    fontWeight={isTodayDate ? "bold" : "normal"}
                    fontSize="sm"
                    _hover={
                      day && !isDisabled
                        ? {
                            bg: isSelected
                              ? "blue.700"
                              : isTodayDate
                              ? "blue.300"
                              : isInRange
                              ? "blue.200"
                              : "gray.200",
                          }
                        : {}
                    }
                    onClick={() => day && handleDateClick(day)}
                    onMouseEnter={() => handleDateHover(day)}
                    onMouseLeave={() => handleDateHover(null)}
                  >
                    {day}
                  </Box>
                );
              })}
            </Grid>
          </VStack>
        </Box>
      )}
    </Box>
  );
};

export default Datepicker;
