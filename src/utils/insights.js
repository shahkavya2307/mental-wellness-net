import { formatDate, getRecentDates, isDateInLastNDays } from './date.js'

function average(numbers) {
  if (!numbers.length) {
    return 0
  }

  return numbers.reduce((sum, value) => sum + value, 0) / numbers.length
}

function getHabitCompletionsThisWeek(habit) {
  return habit.completedDates.filter((date) => isDateInLastNDays(date, 7)).length
}

export function calculateDashboardMetrics(moodLogs, habits) {
  const recentMoodLogs = moodLogs.filter((log) => isDateInLastNDays(log.date, 7))
  const totalHabitCompletions = habits.reduce(
    (sum, habit) => sum + getHabitCompletionsThisWeek(habit),
    0,
  )

  return {
    averageMood: average(recentMoodLogs.map((log) => log.mood)).toFixed(1),
    averageSleep: average(recentMoodLogs.map((log) => log.sleepHours)).toFixed(1),
    checkIns: recentMoodLogs.length,
    habitCompletions: totalHabitCompletions,
  }
}

export function computeInsights(moodLogs, habits, journalEntries) {
  if (!moodLogs.length) {
    return {
      cards: [],
      chartData: [],
      moodTrend: [],
      triggerSummary: [],
    }
  }

  const lowSleepDays = moodLogs.filter((log) => log.sleepHours < 6)
  const goodSleepDays = moodLogs.filter((log) => log.sleepHours >= 7)
  const lowSleepMood = average(lowSleepDays.map((log) => log.mood))
  const goodSleepMood = average(goodSleepDays.map((log) => log.mood))
  const triggerCounts = moodLogs
    .filter((log) => log.mood <= 5)
    .flatMap((log) => log.tags)
    .reduce((accumulator, tag) => {
      accumulator[tag] = (accumulator[tag] || 0) + 1
      return accumulator
    }, {})

  const topTriggers = Object.entries(triggerCounts)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3)

  const habitConsistency = habits
    .map((habit) => ({
      name: habit.name,
      targetDays: habit.targetDays,
      completed: getHabitCompletionsThisWeek(habit),
    }))
    .sort((left, right) => right.completed - left.completed)

  const journalMentions = journalEntries.length
    ? `${journalEntries.length} reflection${journalEntries.length > 1 ? 's' : ''} this period`
    : 'No reflections yet'

  return {
    cards: [
      {
        title: 'Sleep & mood correlation',
        description:
          goodSleepDays.length && lowSleepDays.length
            ? `Mood averages ${goodSleepMood.toFixed(1)} on 7h+ sleep days versus ${lowSleepMood.toFixed(1)} on under-6h days.`
            : 'Log more sleep data to reveal stronger mood correlation patterns.',
        tone: goodSleepMood > lowSleepMood ? 'positive' : 'neutral',
      },
      {
        title: 'Most common low-mood trigger',
        description: topTriggers.length
          ? `${topTriggers[0][0]} appeared ${topTriggers[0][1]} time(s) on difficult days.`
          : 'Not enough low-mood tags yet to infer a trigger.',
        tone: 'warning',
      },
      {
        title: 'Weekly reflection depth',
        description: `${journalMentions} and ${moodLogs.filter((log) => isDateInLastNDays(log.date, 7)).length} mood check-ins captured.`,
        tone: 'positive',
      },
    ],
    chartData: getRecentDates(7).map((date) => {
      const matchingLog = moodLogs.find((log) => log.date === date)
      return {
        date: formatDate(date),
        mood: matchingLog?.mood || 0,
        sleep: matchingLog?.sleepHours || 0,
        stress: matchingLog?.stress || 0,
      }
    }),
    moodTrend: moodLogs
      .slice(-5)
      .map((log) => `${formatDate(log.date)}: mood ${log.mood}/10, sleep ${log.sleepHours}h`),
    triggerSummary: topTriggers.map(([trigger, count]) => ({
      trigger,
      count,
    })),
    habitConsistency,
  }
}

export function buildWeeklyReport(moodLogs, habits, journalEntries, insights) {
  const weeklyLogs = moodLogs.filter((log) => isDateInLastNDays(log.date, 7))
  const strongestHabit = insights.habitConsistency?.[0]

  return {
    headline: weeklyLogs.length
      ? `Your average mood this week was ${average(weeklyLogs.map((log) => log.mood)).toFixed(1)}/10.`
      : 'Start logging to generate your weekly headline.',
    highlights: [
      strongestHabit
        ? `${strongestHabit.name} was your most consistent habit at ${strongestHabit.completed}/${strongestHabit.targetDays} target days.`
        : 'No habit trend available yet.',
      insights.cards?.[0]?.description || 'No sleep insight available yet.',
      journalEntries.length
        ? `Latest journal: "${journalEntries[0].title}" on ${formatDate(journalEntries[0].date)}.`
        : 'No journal entries recorded this week.',
    ],
    actions: [
      'Protect two early-sleep nights to stabilize mood variability.',
      'Tag difficult days with clearer triggers so correlation becomes more reliable.',
      `Review habit streaks before Sunday to keep momentum visible.`,
    ],
    habitSnapshot: habits.map((habit) => ({
      name: habit.name,
      completions: getHabitCompletionsThisWeek(habit),
      target: habit.targetDays,
    })),
  }
}
