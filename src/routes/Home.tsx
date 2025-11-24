import Datepicker, { type DateRange } from "@/components/ui/DatePicker";
import { Box, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

const Home = () => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedRange, setSelectedRange] = useState<DateRange>({
    start: null,
    end: null,
  });
  // const thirtyDaysFromNow = new Date(
  //   new Date().getTime() + 30 * 24 * 60 * 60 * 1000
  // );

  return (
    <Box p={8} maxW="800px" mx="auto">
      <VStack gap={6} align="start">
        <Box>
          <Text fontSize="2xl" fontWeight="bold" mb={4}>
            Chakra UI v3 Datepicker
          </Text>
          <Text color="gray.600" mb={6}>
            A custom datepicker component with single date and date range
            selection
          </Text>
        </Box>

        <Box>
          <Text fontWeight="semibold" mb={2}>
            Single Date Picker:
          </Text>
          <Datepicker
            mode="single"
            value={selectedDate}
            onChange={setSelectedDate}
          />
        </Box>

        <Box>
          <Text fontWeight="semibold" mb={2}>
            Date Range Picker:
          </Text>
          <Datepicker
            mode="range"
            rangeValue={selectedRange}
            onRangeChange={setSelectedRange}
          />
        </Box>

        {/* <Box>
          <Text fontWeight="semibold" mb={2}>
            Date Range with Restrictions:
          </Text>
          <Datepicker
            mode="range"
            minDate={new Date()}
            maxDate={thirtyDaysFromNow}
            onRangeChange={(range) => console.log("Range:", range)}
          />
          <Text fontSize="sm" color="gray.600" mt={2}>
            Only next 30 days selectable
          </Text>
        </Box> */}

        {selectedDate && (
          <Box p={4} bg="blue.50" borderRadius="md" width="100%">
            <Text fontWeight="semibold" color="blue.800">
              Selected Date:
            </Text>
            <Text color="blue.600">
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </Text>
          </Box>
        )}

        {selectedRange.start && selectedRange.end && (
          <Box p={4} bg="green.50" borderRadius="md" width="100%">
            <Text fontWeight="semibold" color="green.800">
              Selected Date Range:
            </Text>
            <Text color="green.600">
              From:{" "}
              {selectedRange.start.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </Text>
            <Text color="green.600">
              To:{" "}
              {selectedRange.end.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </Text>
            <Text color="green.600" mt={2} fontWeight="semibold">
              Duration:{" "}
              {Math.ceil(
                (selectedRange.end.getTime() - selectedRange.start.getTime()) /
                  (1000 * 60 * 60 * 24)
              )}{" "}
              days
            </Text>
          </Box>
        )}
      </VStack>
    </Box>
  );
};

export default Home;
