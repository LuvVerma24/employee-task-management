const employees = [
    {
        "id": 1,
        "firstName": "Arjun",
        "email": "e@e.com",
        "password": "123",
        "taskCounts": { "active": 2, "newTask": 1, "completed": 1, "failed": 0 },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "UI Design Update",
                "taskDescription": "Update the login screen colors to match the new branding.",
                "taskDate": "2024-02-20",
                "category": "Design"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Client Meeting",
                "taskDescription": "Discuss project milestones with the stakeholders.",
                "taskDate": "2024-02-15",
                "category": "Meeting"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Fix Sidebar Bug",
                "taskDescription": "Resolve the overlapping issue on mobile viewports.",
                "taskDate": "2024-02-22",
                "category": "Dev"
            }
        ]
    },
    {
        "id": 2,
        "firstName": "Sneha",
        "email": "employee2@example.com",
        "password": "123",
        "taskCounts": { 
            "active": 1, 
            "newTask": 0, 
            "completed": 1, 
            "failed": 0 
        },
        "tasks": [
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Database optimization",
                "taskDescription": "Optimize queries for better performance",
                "taskDate": "2024-10-11",
                "category": "Database"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Design new feature",
                "taskDescription": "Create mockups for the new feature",
                "taskDate": "2024-10-09",
                "category": "Design"
            }
        ]
    },
    {
        "id": 3,
        "firstName": "Ravi",
        "email": "employee3@example.com",
        "password": "123",
        "taskCounts": { "active": 2, "newTask": 1, "completed": 1, "failed": 0 },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Content Writing",
                "taskDescription": "Write 3 blog posts regarding the new feature release.",
                "taskDate": "2024-02-25",
                "category": "Marketing"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Social Media Ad",
                "taskDescription": "Create a banner for the LinkedIn campaign.",
                "taskDate": "2024-02-24",
                "category": "Design"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "SEO Audit",
                "taskDescription": "Perform a full SEO crawl of the production site.",
                "taskDate": "2024-02-12",
                "category": "Marketing"
            }
        ]
    },
    {
        "id": 4,
        "firstName": "Priya",
        "email": "employee4@example.com",
        "password": "123",
        "taskCounts": { "active": 2, "newTask": 1, "completed": 0, "failed": 0 },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "App Testing",
                "taskDescription": "Manual testing for the checkout flow.",
                "taskDate": "2024-02-22",
                "category": "QA"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Bug Reporting",
                "taskDescription": "Document all visual glitches found in the latest build.",
                "taskDate": "2024-02-23",
                "category": "QA"
            }
        ]
    },
    {
        "id": 5,
        "firstName": "Karan",
        "email": "employee5@example.com",
        "password": "123",
        "taskCounts": { "active": 1, "newTask": 1, "completed": 1, "failed": 0 },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Server Maintenance",
                "taskDescription": "Apply the latest security patches to the server.",
                "taskDate": "2024-02-26",
                "category": "Dev"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Documentation",
                "taskDescription": "Update the API documentation for the frontend team.",
                "taskDate": "2024-02-14",
                "category": "Dev"
            }
        ]
    }
];
 const admin = [
    {
        "id": 1,
        "email": "admin@me.com",
        "password": "123"
    }
];

export const setLocalS=()=>{
    // Only seed on the very first run. Without this check, every page load/refresh
    // (and every new tab opened) would overwrite real task changes with the
    // original demo data, making task updates look like they "don't save".
    if(!localStorage.getItem('employees')){
        localStorage.setItem('employees',JSON.stringify(employees));
    }
    if(!localStorage.getItem('admins')){
        localStorage.setItem('admins',JSON.stringify(admin));
    }
}

export const GetLocalS=()=>{
    const employee=JSON.parse(localStorage.getItem('employees'))
    const admin=JSON.parse(localStorage.getItem('admins'))
    return {employee,admin}
}