/* =====================================================
   SMARTCRM - JAVASCRIPT
===================================================== */


/* =====================================================
   SAMPLE DATA
===================================================== */

let customers = [
    {
        id: 1,
        name: "John Smith",
        company: "TechCorp",
        email: "john@techcorp.com",
        phone: "+1 555-100-2000",
        status: "Active",
        source: "Website",
        notes: "Interested in enterprise package.",
        added: "Aug 30, 2026"
    },
    {
        id: 2,
        name: "Sarah Williams",
        company: "DesignHub",
        email: "sarah@designhub.com",
        phone: "+1 555-200-3000",
        status: "Active",
        source: "Referral",
        notes: "Looking for a CRM solution.",
        added: "Aug 29, 2026"
    },
    {
        id: 3,
        name: "Michael Brown",
        company: "Global Solutions",
        email: "michael@globalsolutions.com",
        phone: "+1 555-300-4000",
        status: "Prospect",
        source: "Social Media",
        notes: "Follow up next week.",
        added: "Aug 28, 2026"
    },
    {
        id: 4,
        name: "Emily Johnson",
        company: "Creative Studio",
        email: "emily@creativestudio.com",
        phone: "+1 555-400-5000",
        status: "Active",
        source: "Website",
        notes: "Existing customer.",
        added: "Aug 26, 2026"
    }
];


let leads = [
    {
        id: 1,
        name: "Robert Davis",
        company: "Davis Industries",
        email: "robert@davis.com",
        source: "Website",
        score: 85,
        status: "Qualified",
        value: 12000
    },
    {
        id: 2,
        name: "Lisa Anderson",
        company: "Anderson Group",
        email: "lisa@anderson.com",
        source: "Referral",
        score: 72,
        status: "Contacted",
        value: 8500
    },
    {
        id: 3,
        name: "James Wilson",
        company: "Wilson Media",
        email: "james@wilsonmedia.com",
        source: "LinkedIn",
        score: 91,
        status: "Proposal",
        value: 18500
    }
];


let deals = [
    {
        id: 1,
        name: "Enterprise CRM",
        customer: "TechCorp",
        value: 25000,
        stage: "New Lead"
    },
    {
        id: 2,
        name: "CRM Implementation",
        customer: "DesignHub",
        value: 15000,
        stage: "Qualified"
    },
    {
        id: 3,
        name: "Annual CRM Contract",
        customer: "Global Solutions",
        value: 32000,
        stage: "Proposal"
    },
    {
        id: 4,
        name: "Support Package",
        customer: "Creative Studio",
        value: 8500,
        stage: "Won"
    }
];


let tasks = [
    {
        id: 1,
        title: "Call John Smith",
        customer: "TechCorp",
        date: "2026-09-01",
        priority: "High",
        completed: false
    },
    {
        id: 2,
        title: "Send proposal",
        customer: "Global Solutions",
        date: "2026-09-02",
        priority: "Urgent",
        completed: false
    },
    {
        id: 3,
        title: "Follow up with Sarah",
        customer: "DesignHub",
        date: "2026-09-04",
        priority: "Medium",
        completed: false
    }
];


/* =====================================================
   DOM READY
===================================================== */



/* =====================================================
   INITIALIZE CRM
===================================================== */

function initializeCRM() {

    renderCustomers();

    renderRecentCustomers();

    renderLeads();

    renderDeals();

    renderTasks();

    updateDashboard();

    renderCalendar();

    setupNavigation();

    setupForms();

    setupSearch();

}


/* =====================================================
   NAVIGATION
===================================================== */

function setupNavigation() {

    const navLinks =
        document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const page =
                link.getAttribute("data-page");

            showPage(page);

        });

    });


    const mobileMenu =
        document.getElementById("mobileMenu");

    if (mobileMenu) {

        mobileMenu.addEventListener(
            "click",
            function () {

                const sidebar =
                    document.getElementById("sidebar");

                sidebar.classList.toggle("open");

            }
        );

    }

}


/* =====================================================
   SHOW PAGE
===================================================== */

function showPage(pageId) {

    const pages =
        document.querySelectorAll(".page");

    pages.forEach(function (page) {

        page.classList.remove("active-page");

    });


    const selectedPage =
        document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active-page");

    }


    const navLinks =
        document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("data-page")
            === pageId
        ) {

            link.classList.add("active");

        }

    });


    const sidebar =
        document.getElementById("sidebar");

    if (sidebar) {

        sidebar.classList.remove("open");

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================================
   CUSTOMER FUNCTIONS
===================================================== */

function renderCustomers() {

    const table =
        document.getElementById("customerTable");

    if (!table) return;

    table.innerHTML = "";


    customers.forEach(function (customer) {

        const row =
            document.createElement("tr");

        row.innerHTML = `

            <td>

                <div class="customer-cell">

                    <div class="avatar blue-bg">
                        ${getInitials(customer.name)}
                    </div>

                    <strong>
                        ${escapeHTML(customer.name)}
                    </strong>

                </div>

            </td>

            <td>
                ${escapeHTML(customer.company || "-")}
            </td>

            <td>
                ${escapeHTML(customer.email)}
            </td>

            <td>
                ${escapeHTML(customer.phone || "-")}
            </td>

            <td>
                ${getStatusBadge(customer.status)}
            </td>

            <td>

                <button
                    class="text-btn"
                    onclick="viewCustomer(${customer.id})"
                >
                    View
                </button>

                <button
                    class="text-btn"
                    onclick="deleteCustomer(${customer.id})"
                    style="color:#dc2626;margin-left:8px;"
                >
                    Delete
                </button>

            </td>

        `;

        table.appendChild(row);

    });

}


/* =====================================================
   RECENT CUSTOMERS
===================================================== */

function renderRecentCustomers() {

    const table =
        document.getElementById("recentCustomers");

    if (!table) return;

    table.innerHTML = "";


    customers
        .slice()
        .reverse()
        .slice(0, 5)
        .forEach(function (customer) {

            const row =
                document.createElement("tr");

            row.innerHTML = `

                <td>

                    <div class="customer-cell">

                        <div class="avatar blue-bg">
                            ${getInitials(customer.name)}
                        </div>

                        <strong>
                            ${escapeHTML(customer.name)}
                        </strong>

                    </div>

                </td>

                <td>
                    ${escapeHTML(customer.company || "-")}
                </td>

                <td>
                    ${escapeHTML(customer.email)}
                </td>

                <td>
                    ${getStatusBadge(customer.status)}
                </td>

                <td>
                    ${escapeHTML(customer.added)}
                </td>

            `;

            table.appendChild(row);

        });

}


/* =====================================================
   CUSTOMER MODAL
===================================================== */

function openCustomerModal() {

    const modal =
        document.getElementById("customerModal");

    if (!modal) return;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

    const form =
        document.getElementById("customerForm");

    if (form) {

        form.reset();

    }

}


function viewCustomer(id) {

    const customer =
        customers.find(function (item) {

            return item.id === id;

        });


    if (!customer) return;


    alert(
        "Customer Details\n\n" +
        "Name: " + customer.name + "\n" +
        "Company: " + customer.company + "\n" +
        "Email: " + customer.email + "\n" +
        "Phone: " + customer.phone + "\n" +
        "Status: " + customer.status + "\n" +
        "Source: " + customer.source + "\n\n" +
        "Notes: " + customer.notes
    );

}


function deleteCustomer(id) {

    const customer =
        customers.find(function (item) {

            return item.id === id;

        });


    if (!customer) return;


    const confirmed =
        confirm(
            `Delete ${customer.name} from customers?`
        );


    if (!confirmed) return;


    customers =
        customers.filter(function (item) {

            return item.id !== id;

        });


    renderCustomers();

    renderRecentCustomers();

    updateDashboard();

    showToast("Customer deleted successfully");

}


/* =====================================================
   LEAD FUNCTIONS
===================================================== */

function renderLeads() {

    const table =
        document.getElementById("leadTable");

    if (!table) return;

    table.innerHTML = "";


    leads.forEach(function (lead) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>

                <div class="customer-cell">

                    <div class="avatar purple-bg">
                        ${getInitials(lead.name)}
                    </div>

                    <strong>
                        ${escapeHTML(lead.name)}
                    </strong>

                </div>

            </td>

            <td>
                ${escapeHTML(lead.company || "-")}
            </td>

            <td>
                ${escapeHTML(lead.source)}
            </td>

            <td>

                <strong>
                    ${lead.score}
                </strong>

            </td>

            <td>
                ${getLeadBadge(lead.status)}
            </td>

            <td>
                $${formatNumber(lead.value)}
            </td>

            <td>

                <button
                    class="text-btn"
                    onclick="viewLead(${lead.id})"
                >
                    View
                </button>

                <button
                    class="text-btn"
                    onclick="deleteLead(${lead.id})"
                    style="color:#dc2626;margin-left:8px;"
                >
                    Delete
                </button>

            </td>

        `;


        table.appendChild(row);

    });

}


function openLeadModal() {

    const modal =
        document.getElementById("leadModal");

    if (!modal) return;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

    document
        .getElementById("leadForm")
        ?.reset();

}


function viewLead(id) {

    const lead =
        leads.find(function (item) {

            return item.id === id;

        });


    if (!lead) return;


    alert(
        "Lead Details\n\n" +
        "Name: " + lead.name + "\n" +
        "Company: " + lead.company + "\n" +
        "Email: " + lead.email + "\n" +
        "Source: " + lead.source + "\n" +
        "Score: " + lead.score + "\n" +
        "Status: " + lead.status + "\n" +
        "Value: $" + formatNumber(lead.value)
    );

}


function deleteLead(id) {

    if (
        !confirm(
            "Are you sure you want to delete this lead?"
        )
    ) {

        return;

    }


    leads =
        leads.filter(function (lead) {

            return lead.id !== id;

        });


    renderLeads();

    updateDashboard();

    showToast("Lead deleted successfully");

}


/* =====================================================
   DEAL FUNCTIONS
===================================================== */

function renderDeals() {

    const kanban =
        document.getElementById("kanban");

    if (!kanban) return;


    const stages = [
        "New Lead",
        "Qualified",
        "Proposal",
        "Negotiation",
        "Won",
        "Lost"
    ];


    kanban.innerHTML = "";


    stages.forEach(function (stage) {

        const stageDeals =
            deals.filter(function (deal) {

                return deal.stage === stage;

            });


        const column =
            document.createElement("div");

        column.className =
            "kanban-column";


        let cards = "";


        if (stageDeals.length === 0) {

            cards = `
                <div
                    style="
                    color:#94a3b8;
                    font-size:11px;
                    text-align:center;
                    padding:20px 5px;
                    "
                >
                    No deals
                </div>
            `;

        } else {

            stageDeals.forEach(function (deal) {

                cards += `

                    <div class="deal-card">

                        <h4>
                            ${escapeHTML(deal.name)}
                        </h4>

                        <p>
                            ${escapeHTML(deal.customer)}
                        </p>

                        <div
                            style="
                            display:flex;
                            justify-content:space-between;
                            align-items:center;
                            "
                        >

                            <span class="deal-value">
                                $${formatNumber(deal.value)}
                            </span>

                            <button
                                class="text-btn"
                                onclick="deleteDeal(${deal.id})"
                                style="color:#dc2626;"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                `;

            });

        }


        column.innerHTML = `

            <div class="kanban-header">

                <h3>
                    ${stage}
                </h3>

                <span class="kanban-count">
                    ${stageDeals.length}
                </span>

            </div>

            ${cards}

        `;


        kanban.appendChild(column);

    });

}


function openDealModal() {

    const modal =
        document.getElementById("dealModal");

    if (!modal) return;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

    document
        .getElementById("dealForm")
        ?.reset();

}


function deleteDeal(id) {

    if (
        !confirm(
            "Are you sure you want to delete this deal?"
        )
    ) {

        return;

    }


    deals =
        deals.filter(function (deal) {

            return deal.id !== id;

        });


    renderDeals();

    updateDashboard();

    showToast("Deal deleted successfully");

}


/* =====================================================
   TASK FUNCTIONS
===================================================== */

function renderTasks() {

    const grid =
        document.getElementById("taskGrid");

    if (!grid) return;


    grid.innerHTML = "";


    if (tasks.length === 0) {

        grid.innerHTML = `

            <div class="card" style="padding:30px;">
                No tasks available.
            </div>

        `;

        return;

    }


    tasks.forEach(function (task) {

        const card =
            document.createElement("div");

        card.className =
            "task-card";


        const completedClass =
            task.completed
                ? "text-decoration:line-through;color:#94a3b8;"
                : "";


        card.innerHTML = `

            <div class="task-top">

                <span
                    class="priority ${task.priority.toLowerCase()}"
                >
                    ${escapeHTML(task.priority)}
                </span>

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})"
                >

            </div>


            <h3
                style="${completedClass}"
            >
                ${escapeHTML(task.title)}
            </h3>


            <p>
                Customer:
                ${escapeHTML(task.customer || "General")}
            </p>


            <p>
                📅
                ${formatDate(task.date)}
            </p>


            <button
                class="text-btn"
                onclick="deleteTask(${task.id})"
                style="color:#dc2626;"
            >
                Delete
            </button>

        `;


        grid.appendChild(card);

    });

}


function openTaskModal() {

    const modal =
        document.getElementById("taskModal");

    if (!modal) return;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

    document
        .getElementById("taskForm")
        ?.reset();

}


function toggleTask(id) {

    const task =
        tasks.find(function (item) {

            return item.id === id;

        });


    if (!task) return;


    task.completed =
        !task.completed;


    renderTasks();

    showToast(
        task.completed
            ? "Task completed"
            : "Task marked as incomplete"
    );

}


function deleteTask(id) {

    if (
        !confirm(
            "Are you sure you want to delete this task?"
        )
    ) {

        return;

    }


    tasks =
        tasks.filter(function (task) {

            return task.id !== id;

        });


    renderTasks();

    updateDashboard();

    showToast("Task deleted successfully");

}


/* =====================================================
   FORM HANDLERS
===================================================== */

function setupForms() {

    const customerForm =
        document.getElementById("customerForm");


    if (customerForm) {

        customerForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const customer = {

                    id: Date.now(),

                    name:
                        document
                            .getElementById("customerName")
                            .value
                            .trim(),

                    company:
                        document
                            .getElementById("customerCompany")
                            .value
                            .trim(),

                    email:
                        document
                            .getElementById("customerEmail")
                            .value
                            .trim(),

                    phone:
                        document
                            .getElementById("customerPhone")
                            .value
                            .trim(),

                    status:
                        document
                            .getElementById("customerStatus")
                            .value,

                    source:
                        document
                            .getElementById("customerSource")
                            .value,

                    notes:
                        document
                            .getElementById("customerNotes")
                            .value
                            .trim(),

                    added:
                        getCurrentDate()

                };


               customers.push(customer);

saveCRMData();

renderCustomers();

renderRecentCustomers();


                updateDashboard();

                closeModal("customerModal");

                showToast(
                    "Customer added successfully"
                );

            }
        );

    }


    const leadForm =
        document.getElementById("leadForm");


    if (leadForm) {

        leadForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const lead = {

                    id: Date.now(),

                    name:
                        document
                            .getElementById("leadName")
                            .value
                            .trim(),

                    company:
                        document
                            .getElementById("leadCompany")
                            .value
                            .trim(),

                    email:
                        document
                            .getElementById("leadEmail")
                            .value
                            .trim(),

                    source:
                        document
                            .getElementById("leadSource")
                            .value,

                    score:
                        Math.floor(
                            Math.random() * 31
                        ) + 60,

                    status:
                        document
                            .getElementById("leadStatus")
                            .value,

                    value:
                        Number(
                            document
                                .getElementById("leadValue")
                                .value
                        ) || 0

                };


                leads.push(lead);


                renderLeads();

                updateDashboard();

                closeModal("leadModal");

                showToast(
                    "Lead added successfully"
                );

            }
        );

    }


    const dealForm =
        document.getElementById("dealForm");


    if (dealForm) {

        dealForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const deal = {

                    id: Date.now(),

                    name:
                        document
                            .getElementById("dealName")
                            .value
                            .trim(),

                    customer:
                        document
                            .getElementById("dealCustomer")
                            .value
                            .trim(),

                    value:
                        Number(
                            document
                                .getElementById("dealValue")
                                .value
                        ) || 0,

                    stage:
                        document
                            .getElementById("dealStage")
                            .value

                };


                deals.push(deal);


                renderDeals();

                updateDashboard();

                closeModal("dealModal");

                showToast(
                    "Deal added successfully"
                );

            }
        );

    }


    const taskForm =
        document.getElementById("taskForm");


    if (taskForm) {

        taskForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const task = {

                    id: Date.now(),

                    title:
                        document
                            .getElementById("taskTitle")
                            .value
                            .trim(),

                    customer:
                        document
                            .getElementById("taskCustomer")
                            .value
                            .trim(),

                    date:
                        document
                            .getElementById("taskDate")
                            .value ||
                        getTomorrowDate(),

                    priority:
                        document
                            .getElementById("taskPriority")
                            .value,

                    completed: false

                };


                tasks.push(task);


                renderTasks();

                closeModal("taskModal");

                showToast(
                    "Task added successfully"
                );

            }
        );

    }

}


/* =====================================================
   CLOSE MODAL
===================================================== */

function closeModal(modalId) {

    const modal =
        document.getElementById(modalId);

    if (!modal) return;


    modal.classList.remove("show");


    const openModals =
        document.querySelectorAll(
            ".modal-overlay.show"
        );


    if (openModals.length === 0) {

        document.body.style.overflow = "";

    }

}


/* =====================================================
   CLICK OUTSIDE MODAL
===================================================== */

document.addEventListener(
    "click",
    function (event) {

        if (
            event.target.classList.contains(
                "modal-overlay"
            )
        ) {

            event.target.classList.remove("show");

            document.body.style.overflow = "";

        }

    }
);


/* =====================================================
   SEARCH
===================================================== */

function setupSearch() {

    const customerSearch =
        document.getElementById(
            "customerSearch"
        );


    if (customerSearch) {

        customerSearch.addEventListener(
            "input",
            filterCustomers
        );

    }


    const customerStatusFilter =
        document.getElementById(
            "customerStatusFilter"
        );


    if (customerStatusFilter) {

        customerStatusFilter.addEventListener(
            "change",
            filterCustomers
        );

    }


    const leadSearch =
        document.getElementById(
            "leadSearch"
        );


    if (leadSearch) {

        leadSearch.addEventListener(
            "input",
            filterLeads
        );

    }


    const leadStatusFilter =
        document.getElementById(
            "leadStatusFilter"
        );


    if (leadStatusFilter) {

        leadStatusFilter.addEventListener(
            "change",
            filterLeads
        );

    }


    const globalSearch =
        document.getElementById(
            "globalSearch"
        );


    if (globalSearch) {

        globalSearch.addEventListener(
            "input",
            function () {

                const value =
                    globalSearch.value
                        .toLowerCase()
                        .trim();


                if (!value) return;


                const customerMatch =
                    customers.some(function (customer) {

                        return (
                            customer.name
                                .toLowerCase()
                                .includes(value) ||

                            customer.company
                                .toLowerCase()
                                .includes(value) ||

                            customer.email
                                .toLowerCase()
                                .includes(value)
                        );

                    });


                const leadMatch =
                    leads.some(function (lead) {

                        return (
                            lead.name
                                .toLowerCase()
                                .includes(value) ||

                            lead.company
                                .toLowerCase()
                                .includes(value)
                        );

                    });


                if (customerMatch) {

                    showPage("customers");

                } else if (leadMatch) {

                    showPage("leads");

                }

            }
        );

    }

}


/* =====================================================
   FILTER CUSTOMERS
===================================================== */

function filterCustomers() {

    const searchInput =
        document.getElementById(
            "customerSearch"
        );


    const statusInput =
        document.getElementById(
            "customerStatusFilter"
        );


    const search =
        searchInput
            ? searchInput.value.toLowerCase()
            : "";


    const status =
        statusInput
            ? statusInput.value
            : "all";


    const table =
        document.getElementById(
            "customerTable"
        );


    if (!table) return;


    table.innerHTML = "";


    const filtered =
        customers.filter(function (customer) {

            const matchesSearch =
                customer.name
                    .toLowerCase()
                    .includes(search) ||

                customer.company
                    .toLowerCase()
                    .includes(search) ||

                customer.email
                    .toLowerCase()
                    .includes(search);


            const matchesStatus =
                status === "all" ||
                customer.status === status;


            return (
                matchesSearch &&
                matchesStatus
            );

        });


    filtered.forEach(function (customer) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>

                <div class="customer-cell">

                    <div class="avatar blue-bg">
                        ${getInitials(customer.name)}
                    </div>

                    <strong>
                        ${escapeHTML(customer.name)}
                    </strong>

                </div>

            </td>

            <td>
                ${escapeHTML(customer.company || "-")}
            </td>

            <td>
                ${escapeHTML(customer.email)}
            </td>

            <td>
                ${escapeHTML(customer.phone || "-")}
            </td>

            <td>
                ${getStatusBadge(customer.status)}
            </td>

            <td>

                <button
                    class="text-btn"
                    onclick="viewCustomer(${customer.id})"
                >
                    View
                </button>

                <button
                    class="text-btn"
                    onclick="deleteCustomer(${customer.id})"
                    style="color:#dc2626;margin-left:8px;"
                >
                    Delete
                </button>

            </td>

        `;


        table.appendChild(row);

    });

}


/* =====================================================
   FILTER LEADS
===================================================== */

function filterLeads() {

    const searchInput =
        document.getElementById(
            "leadSearch"
        );


    const statusInput =
        document.getElementById(
            "leadStatusFilter"
        );


    const search =
        searchInput
            ? searchInput.value.toLowerCase()
            : "";


    const status =
        statusInput
            ? statusInput.value
            : "all";


    const table =
        document.getElementById(
            "leadTable"
        );


    if (!table) return;


    table.innerHTML = "";


    const filtered =
        leads.filter(function (lead) {

            const matchesSearch =
                lead.name
                    .toLowerCase()
                    .includes(search) ||

                lead.company
                    .toLowerCase()
                    .includes(search) ||

                lead.email
                    .toLowerCase()
                    .includes(search);


            const matchesStatus =
                status === "all" ||
                lead.status === status;


            return (
                matchesSearch &&
                matchesStatus
            );

        });


    filtered.forEach(function (lead) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>

                <div class="customer-cell">

                    <div class="avatar purple-bg">
                        ${getInitials(lead.name)}
                    </div>

                    <strong>
                        ${escapeHTML(lead.name)}
                    </strong>

                </div>

            </td>

            <td>
                ${escapeHTML(lead.company || "-")}
            </td>

            <td>
                ${escapeHTML(lead.source)}
            </td>

            <td>
                <strong>${lead.score}</strong>
            </td>

            <td>
                ${getLeadBadge(lead.status)}
            </td>

            <td>
                $${formatNumber(lead.value)}
            </td>

            <td>

                <button
                    class="text-btn"
                    onclick="viewLead(${lead.id})"
                >
                    View
                </button>

                <button
                    class="text-btn"
                    onclick="deleteLead(${lead.id})"
                    style="color:#dc2626;margin-left:8px;"
                >
                    Delete
                </button>

            </td>

        `;


        table.appendChild(row);

    });

}


/* =====================================================
   DASHBOARD UPDATE
===================================================== */

function updateDashboard() {

    const totalCustomers =
        document.getElementById(
            "totalCustomers"
        );


    const totalLeads =
        document.getElementById(
            "totalLeads"
        );


    const openDeals =
        document.getElementById(
            "openDeals"
        );


    const totalRevenue =
        document.getElementById(
            "totalRevenue"
        );


    if (totalCustomers) {

        totalCustomers.textContent =
            customers.length;

    }


    if (totalLeads) {

        totalLeads.textContent =
            leads.length;

    }


    const openDealList =
        deals.filter(function (deal) {

            return (
                deal.stage !== "Won" &&
                deal.stage !== "Lost"
            );

        });


    if (openDeals) {

        openDeals.textContent =
            openDealList.length;

    }


    const revenue =
        deals
            .filter(function (deal) {

                return deal.stage === "Won";

            })
            .reduce(function (total, deal) {

                return total + deal.value;

            }, 0);


    if (totalRevenue) {

        totalRevenue.textContent =
            "$" + formatNumber(revenue);

    }


    updatePipelineCounts();

    updateReportStats();

}


/* =====================================================
   PIPELINE COUNTS
===================================================== */

function updatePipelineCounts() {

    const newLead =
        document.getElementById(
            "newLeadCount"
        );


    const qualified =
        document.getElementById(
            "qualifiedCount"
        );


    const proposal =
        document.getElementById(
            "proposalCount"
        );


    const won =
        document.getElementById(
            "wonCount"
        );


    if (newLead) {

        newLead.textContent =
            deals.filter(
                deal => deal.stage === "New Lead"
            ).length;

    }


    if (qualified) {

        qualified.textContent =
            deals.filter(
                deal => deal.stage === "Qualified"
            ).length;

    }


    if (proposal) {

        proposal.textContent =
            deals.filter(
                deal => deal.stage === "Proposal"
            ).length;

    }


    if (won) {

        won.textContent =
            deals.filter(
                deal => deal.stage === "Won"
            ).length;

    }

}


/* =====================================================
   REPORT STATISTICS
===================================================== */

function updateReportStats() {

    const revenue =
        deals
            .filter(
                deal => deal.stage === "Won"
            )
            .reduce(
                (sum, deal) =>
                    sum + deal.value,
                0
            );


    const wonDeals =
        deals.filter(
            deal => deal.stage === "Won"
        );


    const average =
        wonDeals.length
            ? revenue / wonDeals.length
            : 0;


    const reportRevenue =
        document.getElementById(
            "reportRevenue"
        );


    const reportWon =
        document.getElementById(
            "reportWon"
        );


    const averageDeal =
        document.getElementById(
            "averageDeal"
        );


    if (reportRevenue) {

        reportRevenue.textContent =
            "$" + formatNumber(revenue);

    }


    if (reportWon) {

        reportWon.textContent =
            wonDeals.length;

    }


    if (averageDeal) {

        averageDeal.textContent =
            "$" + formatNumber(
                Math.round(average)
            );

    }

}


/* =====================================================
   CALENDAR
===================================================== */

let calendarDate =
    new Date();


function renderCalendar() {

    const monthElement =
        document.getElementById(
            "calendarMonth"
        );


    const daysElement =
        document.getElementById(
            "calendarDays"
        );


    if (!monthElement || !daysElement) {
        return;
    }


    const year =
        calendarDate.getFullYear();


    const month =
        calendarDate.getMonth();


    const monthName =
        calendarDate.toLocaleString(
            "default",
            {
                month: "long"
            }
        );


    monthElement.textContent =
        `${monthName} ${year}`;


    daysElement.innerHTML = "";


    const firstDay =
        new Date(
            year,
            month,
            1
        ).getDay();


    const daysInMonth =
        new Date(
            year,
            month + 1,
            0
        ).getDate();


    for (
        let i = 0;
        i < firstDay;
        i++
    ) {

        const empty =
            document.createElement("div");

        empty.className =
            "calendar-day";

        empty.style.visibility =
            "hidden";

        daysElement.appendChild(empty);

    }


    for (
        let day = 1;
        day <= daysInMonth;
        day++
    ) {

        const dayElement =
            document.createElement("div");

        dayElement.className =
            "calendar-day";


        const today =
            new Date();


        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {

            dayElement.classList.add(
                "today"
            );

        }


        dayElement.innerHTML = `
            <strong>${day}</strong>
        `;


        daysElement.appendChild(
            dayElement
        );

    }

}


function changeMonth(direction) {

    calendarDate.setMonth(
        calendarDate.getMonth() + direction
    );


    renderCalendar();

}


/* =====================================================
   TOAST
===================================================== */

function showToast(message) {

    const toast =
        document.getElementById("toast");


    const toastMessage =
        document.getElementById(
            "toastMessage"
        );


    if (!toast || !toastMessage) {
        return;
    }


    toastMessage.textContent =
        message;


    toast.classList.add("show");


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

}


/* =====================================================
   HELPER FUNCTIONS
===================================================== */

function getInitials(name) {

    if (!name) return "NA";


    return name
        .split(" ")
        .map(word => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

}


function formatNumber(number) {

    return Number(number || 0)
        .toLocaleString(
            "en-US",
            {
                maximumFractionDigits: 0
            }
        );

}


function getCurrentDate() {

    const date =
        new Date();


    return date.toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "2-digit",
            year: "numeric"
        }
    );

}


function getTomorrowDate() {

    const date =
        new Date();


    date.setDate(
        date.getDate() + 1
    );


    return date
        .toISOString()
        .split("T")[0];

}


function formatDate(dateString) {

    if (!dateString) {
        return "-";
    }


    const date =
        new Date(
            dateString + "T00:00:00"
        );


    return date.toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );

}


/* =====================================================
   STATUS BADGES
===================================================== */

function getStatusBadge(status) {

    const className =
        status
            .toLowerCase()
            .replace(/\s+/g, "-");


    return `
        <span class="badge ${className}">
            ${escapeHTML(status)}
        </span>
    `;

}


function getLeadBadge(status) {

    const className =
        status
            .toLowerCase()
            .replace(/\s+/g, "-");


    return `
        <span class="badge ${className}">
            ${escapeHTML(status)}
        </span>
    `;

}


/* =====================================================
   SECURITY HELPER
===================================================== */

function escapeHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =====================================================
   NOTIFICATION BUTTON
===================================================== */

const notificationBtn =
    document.getElementById(
        "notificationBtn"
    );


if (notificationBtn) {

    notificationBtn.addEventListener(
        "click",
        function () {

            showToast(
                "You have 3 new notifications"
            );

        }
    );

}


/* =====================================================
   ESC KEY CLOSES MODALS
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            document
                .querySelectorAll(
                    ".modal-overlay.show"
                )
                .forEach(function (modal) {

                    modal.classList.remove(
                        "show"
                    );

                });


            document.body.style.overflow = "";

        }

    }
);

/* =====================================================
   LOCAL STORAGE - SAVE CRM DATA
===================================================== */

function saveCRMData() {
    localStorage.setItem(
        "smartcrm_customers",
        JSON.stringify(customers)
    );

    localStorage.setItem(
        "smartcrm_leads",
        JSON.stringify(leads)
    );

    localStorage.setItem(
        "smartcrm_deals",
        JSON.stringify(deals)
    );

    localStorage.setItem(
        "smartcrm_tasks",
        JSON.stringify(tasks)
    );
}


/* =====================================================
   LOAD CRM DATA
===================================================== */

function loadCRMData() {

    const savedCustomers =
        localStorage.getItem("smartcrm_customers");

    const savedLeads =
        localStorage.getItem("smartcrm_leads");

    const savedDeals =
        localStorage.getItem("smartcrm_deals");

    const savedTasks =
        localStorage.getItem("smartcrm_tasks");


    if (savedCustomers) {
        customers = JSON.parse(savedCustomers);
    }

    if (savedLeads) {
        leads = JSON.parse(savedLeads);
    }

    if (savedDeals) {
        deals = JSON.parse(savedDeals);
    }

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}


/* =====================================================
   LOAD DATA BEFORE CRM STARTS
===================================================== */

/* =====================================================
   ESC KEY CLOSES MODALS
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            document
                .querySelectorAll(
                    ".modal-overlay.show"
                )
                .forEach(function (modal) {

                    modal.classList.remove("show");

                });

            document.body.style.overflow = "";

        }

    }
);


/* =====================================================
   LOCAL STORAGE - SAVE CRM DATA
===================================================== */

function saveCRMData() {

    localStorage.setItem(
        "smartcrm_customers",
        JSON.stringify(customers)
    );

    localStorage.setItem(
        "smartcrm_leads",
        JSON.stringify(leads)
    );

    localStorage.setItem(
        "smartcrm_deals",
        JSON.stringify(deals)
    );

    localStorage.setItem(
        "smartcrm_tasks",
        JSON.stringify(tasks)
    );

}


/* =====================================================
   LOAD CRM DATA
===================================================== */

function loadCRMData() {

    const savedCustomers =
        localStorage.getItem("smartcrm_customers");

    const savedLeads =
        localStorage.getItem("smartcrm_leads");

    const savedDeals =
        localStorage.getItem("smartcrm_deals");

    const savedTasks =
        localStorage.getItem("smartcrm_tasks");


    if (savedCustomers) {
        customers = JSON.parse(savedCustomers);
    }

    if (savedLeads) {
        leads = JSON.parse(savedLeads);
    }

    if (savedDeals) {
        deals = JSON.parse(savedDeals);
    }

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

}


/* =====================================================
   START CRM
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadCRMData();

        initializeCRM();

    }
);




/* =====================================================
   END OF SMARTCRM JAVASCRIPT
===================================================== */
