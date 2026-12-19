export const buildQuestionParams = (filters, search) => ({
  ...(filters.spec != null && { specializationId: filters.spec }),
  ...(filters.skills.length > 0 && {
    skills: filters.skills.join(","),
    skillFilterMode: "ANY"
  }),
  ...(filters.complexity.length > 0 && {
    complexity: filters.complexity.join(",")
  }),
  ...(filters.rate.length > 0 && {
    rate: filters.rate.join(",")
  }),
  ...(search.trim().length > 0 && {
    titleOrDescription: search.trim()
  })
});
