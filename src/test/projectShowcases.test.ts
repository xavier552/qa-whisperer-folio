import { describe, expect, it } from "vitest";
import { getProjectShowcase, getProjectShowcasePath } from "@/data/projectShowcases";

describe("QA project showcases", () => {
  it("keeps the two supplied automation repositories on the Automation page", () => {
    expect(getProjectShowcase("automation")?.pageTitle).toBe("Automation Testing – Inside My QA Lab");
    expect(getProjectShowcase("automation")?.projects.map((project) => project.githubUrl)).toEqual([
      "https://github.com/xavier552/QA-Automation_practice_final_project/tree/master",
      "https://github.com/xavier552/Appium_Java_Automation_-SwagLabsapk",
    ]);
  });

  it("uses the documented Postman repository for API work", () => {
    expect(getProjectShowcase("api")?.projects[0]?.githubUrl).toBe(
      "https://github.com/xavier552/POSTMAN_REST-APIs",
    );
  });

  it("keeps Performance Testing as a no-link Coming Soon placeholder", () => {
    const performance = getProjectShowcase("performance");
    expect(performance?.projects).toHaveLength(0);
    expect(performance?.comingSoonMessage).toBe(
      "Performance testing projects and verified results are coming soon.",
    );
  });

  it("uses the SQL practice repository without claiming test results", () => {
    const sql = getProjectShowcase("sql");
    expect(sql?.projects[0]?.githubUrl).toBe("https://github.com/xavier552/Sql_Full_query-");
    expect(sql?.projects[0]?.sections[1]?.items[2]).toBe(
      "Dedicated database-validation scenarios and pass/fail results are not listed in the repository documentation.",
    );
  });

  it("routes every category through the shared project showcase page", () => {
    expect(["automation", "api", "performance", "sql"].map(getProjectShowcasePath)).toEqual([
      "/projects/automation",
      "/projects/api",
      "/projects/performance",
      "/projects/sql",
    ]);
  });
});