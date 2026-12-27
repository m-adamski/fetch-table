export interface User {
    id: string;
    firstName: string;
    lastName: string;
    type: string;
    emailAddress: string;
    department: string;
    status: string;
}

const FIRST_NAMES = [ "Abigail", "Benjamin", "Charlotte", "Daniel", "Emma", "Finn", "Grace", "Henry", "Isabella", "James" ];
const LAST_NAMES = [ "Young", "Baker", "Clark", "Davis", "Evans", "Garcia", "Harris", "Jones", "King", "Lewis" ];

/**
 * Deterministic dataset, so tests can rely on exact values:
 * 95 users, 10 administrators (every "Abigail"), 48 in Sales and 47 in Marketing.
 */
export const users: User[] = Array.from({ length: 95 }, (_, index) => {
    const firstName = FIRST_NAMES[index % 10];
    const lastName = LAST_NAMES[Math.floor(index / 10)];

    return {
        id: String(index + 1),
        firstName,
        lastName,
        type: index % 10 === 0 ? "Administrator" : "Member",
        emailAddress: `${ firstName }.${ lastName }@example.com`.toLowerCase(),
        department: index % 2 === 0 ? "Sales" : "Marketing",
        status: index % 3 === 0 ? "Inactive" : "Active",
    };
});
