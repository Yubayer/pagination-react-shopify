import Pagination from "@components/pagination/Pagination";
import { usePagination } from "../hooks/pagination/usePagination";

const pagination = usePagination(filteredCustomers, 10);

<Pagination {...pagination} label="customers" />
