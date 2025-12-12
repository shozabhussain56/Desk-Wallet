import IncomeVsExpenseChart from "../../components/userDashboard/incomeVsExpenseChart";
import useExpenseVsIncomeSummary from '../../hooks/useExpenseVsIncomeSummary';
import Info from "../../components/utils/Info";
import Container from "../../components/utils/Container";
import toast, { Toaster } from "react-hot-toast";

function UserStatistics() {
    const months = getMonths();
    const [data, , isError] = useExpenseVsIncomeSummary(months);

    if (isError) {
        toast.error("Failed to fetch information. Try again later!");
        return (
            <Container activeNavId={9}>
                <Toaster/>
                <Info text="No data found!" />
            </Container>
        );
    }

    return (
        <Container activeNavId={9}>
            <Toaster/>
            <IncomeVsExpenseChart data={data} />
        </Container>
    );
}

export default UserStatistics;

function getMonths() {
    const months = [];
    const current_date = new Date();

    for (let i = 11; i >= 0; i--) {
        const date = new Date(current_date.getFullYear(), current_date.getMonth() - i, 1);
        months.push({
            id: date.getMonth() + 1,
            year: date.getFullYear(),
            monthName: date.toLocaleString('en-US', { month: 'long' })
        });
    }

    return months;
}
