import * as React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

interface PaginationRoundedProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function PaginationRounded({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationRoundedProps) {
  const handlePageChange = (_: React.ChangeEvent<unknown>, page: number) => {
    onPageChange(page);
  };

  return (
    <Stack spacing={2} alignItems="center" marginTop={6}>
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={handlePageChange}
        variant="outlined"
        shape="circular"
        sx={{
          "& .MuiPaginationItem-root": {
            color: "#E5E5E5",
            borderColor: "#454549",
            fontWeight: 500,
            transition: "all 0.2s ease",
            "&:hover": {
              borderColor: "#11B0C8",
              backgroundColor: "rgba(17, 176, 200, 0.15)",
            },
          },
          "& .MuiPaginationItem-root.Mui-selected": {
            backgroundColor: "#11B0C8",
            borderColor: "#11B0C8",
            color: "#FFFFFF",
            "&:hover": {
              backgroundColor: "#0e96ab",
              borderColor: "#0e96ab",
            },
          },
          "& .MuiPaginationItem-ellipsis": {
            color: "#9CA3AF",
            border: "none",
          },
          "& .MuiPaginationItem-previousNext": {
            borderColor: "transparent",
            color: "#FFFFFF",
            "&:hover": {
              color: "#11B0C8",
              backgroundColor: "transparent",
              borderColor: "transparent",
            },
          },
        }}
      />
    </Stack>
  );
}