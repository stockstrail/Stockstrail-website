export interface HolidayFAQ {
  id: string;
  question: string;
  answer: string;
}

export const HOLIDAY_FAQS_DATA: HolidayFAQ[] = [
  {
    id: 'faq-1',
    question: 'Is today a stock market holiday or a working day in India (NSE & BSE)?',
    answer:
      'The Indian stock exchanges—National Stock Exchange (NSE) and Bombay Stock Exchange (BSE)—operate from Monday to Friday between 09:15 AM and 03:30 PM IST. If today is a declared national festival holiday or a weekend (Saturday/Sunday), trading is closed. Check the real-time Live Market Status widget at the top of this page to verify today’s live trading status in real time.',
  },
  {
    id: 'faq-2',
    question: 'Is today a working day in share market for equity and derivatives?',
    answer:
      'The share market is open for trading on all standard weekdays (Monday to Friday) except for 10 official trading holidays in 2027. Regular trading hours are 09:15 AM to 03:30 PM IST for Equity and Futures & Options (F&O).',
  },
  {
    id: 'faq-3',
    question: 'Are stock markets in India open on Saturdays and Sundays?',
    answer:
      'No, regular stock market trading on NSE and BSE is strictly closed on Saturdays and Sundays. In 2027, 9 major holidays fall on weekends—including Mahashivratri, Maharashtra Day, Independence Day, Ganesh Chaturthi, Mahatma Gandhi Jayanti, Dussehra, Diwali-Balipratipada, Prakash Gurpurb Sri Guru Nanak Dev, and Christmas—with no compensatory weekday holidays.',
  },
  {
    id: 'faq-4',
    question: 'What are the official stock market holidays in September 2027?',
    answer:
      'There are no weekday trading holidays on NSE or BSE in September 2027. Ganesh Chaturthi falls on Saturday, September 4, 2027, which is already a standard weekend closure. All weekdays in September 2027 are regular working trading days (09:15 AM to 03:30 PM IST).',
  },
  {
    id: 'faq-5',
    question: 'What is the full NSE & BSE trading holiday calendar list for 2027?',
    answer:
      'There are 10 official weekday trading holidays declared by NSE and BSE for 2027: Republic Day (Jan 26), Id-Ul-Fitr / Ramzan Id (Mar 10), Holi (Mar 22), Good Friday (Mar 26), Dr. Baba Saheb Ambedkar Jayanti (Apr 14), Shri Ram Navami (Apr 15), Shri Mahavir Jayanti (Apr 19), Bakri Id (May 17), Muharram (Jun 16), and Diwali Laxmi Pujan (Oct 29).',
  },
  {
    id: 'faq-6',
    question: 'When is Diwali Muhurat Trading in 2027 and what are the session timings?',
    answer:
      'Diwali Muhurat Trading for the year 2027 will be held on Friday, October 29, 2027 (Diwali Laxmi Pujan). Both NSE and BSE will announce the exact session timings through a separate circular later.',
  },
  {
    id: 'faq-7',
    question: 'Why is the stock market open when banks are closed on certain holidays?',
    answer:
      'Bank holidays in India are governed by individual state notifications under the Negotiable Instruments Act, 1881. Stock exchanges (NSE and BSE) operate under uniform nationwide SEBI regulations. On regional bank holidays or administrative closing dates, physical bank branches might be closed, but digital stock market trading, Demat operations, and UPI/NEFT fund transfers continue normally.',
  },
  {
    id: 'faq-8',
    question: 'How do stock market holidays affect Mutual Fund SIPs and NAV allotment?',
    answer:
      'If your Mutual Fund SIP deduction date coincides with an NSE/BSE holiday or weekend, your bank auto-debit may be processed, but mutual fund unit allotment is executed on the next business day using the closing Net Asset Value (NAV) of that next working day.',
  },
  {
    id: 'faq-9',
    question: 'What is the difference between a trading holiday and a clearing holiday?',
    answer:
      'A trading holiday means no buy or sell orders can be placed or executed on the exchange. A clearing holiday means trading is active, but banks and clearing corporations do not settle cash or securities on that day. Under the T+1 settlement cycle, settlements for trades placed before a clearing holiday shift to the next business day.',
  },
  {
    id: 'faq-10',
    question: 'What are the MCX commodity market trading timings on holidays?',
    answer:
      'The Multi Commodity Exchange (MCX) follows a split-session model: Morning Session (09:00 AM – 05:00 PM) and Evening Session (05:00 PM – 11:30 PM). On several festival holidays (such as Id-Ul-Fitr, Holi, Ambedkar Jayanti, Ram Navami, Mahavir Jayanti, Bakri Id, and Muharram), the morning session is closed while the evening session remains open to align with international commodity markets.',
  },
];
