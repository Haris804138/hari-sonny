export type TradingMetricCard = {
  title: string;
  value: string;
  percent: string;
  iconName: 'wallet' | 'trend-up' | 'trend-down' | 'dollar';
  isPositive: boolean;
  button?: boolean;
};

export const tradingMetricsData: TradingMetricCard[] = [
  {
    title: 'Total Portfolio Value',
    value: '$142,530.00',
    percent: '+8.4%',
    iconName: 'wallet',
    isPositive: true,
  },
  {
    title: 'Total Profit/Loss (P&L)',
    value: '+$24,180.00',
    percent: '+12.2%',
    iconName: 'trend-up',
    isPositive: true,
  },
  {
    title: "Today's Profit/Loss",
    value: '+$1,240.00',
    percent: '-1.8%',
    iconName: 'trend-down',
    isPositive: false,
  },
  {
    title: 'Available Balance',
    value: '$38,450.00',
    percent: '+3.1%',
    iconName: 'dollar',
    isPositive: true,
  },
];

export function getTradingMetricsData() {
  return tradingMetricsData;
}
