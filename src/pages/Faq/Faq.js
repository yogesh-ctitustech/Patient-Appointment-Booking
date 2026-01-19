import React from "react";
import PageTitle from "../../components/PageTitle/PageTitle";
import { Accordion } from "../../components/Accordion/Accordion";

const Faq = () => {
  const faqData = [
    {
      title: `Are there any fees for rescheduling or canceling a meeting?`,
      content: `Rescheduling is free if done at least 24 hours before the
                  scheduled meeting time. Late cancellations or no-shows may
                  incur a fee depending on your subscription plan. Premium
                  members enjoy unlimited rescheduling privileges without
                  penalties.`,
    },
    {
      title: `What are the available time slots for scheduling meetings?`,
      content: `Our scheduling system offers flexible time slots from 8 AM to
                  8 PM in your local time zone, seven days a week. Meeting
                  durations can be set for 15, 30, 45, or 60 minutes by default,
                  with custom durations available for premium subscribers. Your
                  availability preferences can be configured in your account
                  settings.`,
    },
    {
      title: `Can I invite multiple participants to a scheduled meeting?`,
      content: `Yes, you can invite up to 10 participants with our standard
                  plan and up to 50 participants with our business plan. All
                  invitees will receive calendar invitations with meeting
                  details and reminders. Each participant can confirm their
                  attendance or suggest alternative times if needed.`,
    },
    {
      title: `How do I integrate the scheduling system with my calendar?`,
      content: `Our scheduling service integrates seamlessly with Google
                  Calendar, Microsoft Outlook, Apple Calendar, and other major
                  calendar providers. Simply go to your account settings, select
                  "Calendar Integration," and follow the authorization steps.
                  Once connected, your existing appointments will be
                  synchronized to prevent double-bookings.`,
    },
    {
      title: `Are there automatic reminders for scheduled meetings?`,
      content: `Yes, all participants receive automatic email reminders 24
                  hours and 1 hour before the scheduled meeting. You can
                  customize reminder timing and add SMS notifications in your
                  notification preferences. Premium users can set up additional
                  custom reminders and personalize notification messages.`,
    },
  ];
  return (
    <>
      <PageTitle
        title="FAQ"
        subtitle="Join thousands of professionals who've eliminated scheduling headaches with It."
      />

      {/* FAQ section */}
      <div className="mt-16   mb-16 px-4 sm:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="divide-y divide-gray-300 container mx-auto">
            {faqData.map((faq, index) => (
              <Accordion
                key={index}
                title={faq?.title}
                content={faq?.content}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
