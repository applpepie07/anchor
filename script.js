/* =====================================================
   ANCHOR
   Student Wellbeing App
===================================================== */


/* ================= DATA ================= */

let selectedMood = "";
let selectedProblems = [];
let completedHabits = [];

const bodyPrompts = [

    "What did your body help you do today?",

    "Name one thing your body allowed you to experience today.",

    "What is something your body deserves gratitude for?",

    "Instead of judging how your body looks, notice how it feels.",

    "Your worth is not determined by your appearance.",

    "You don't need to look a certain way to deserve care.",

    "What would you say to a friend who was criticizing their body?"
];


/* ================= STORAGE ================= */

function saveData() {

    const data = {

        mood: selectedMood,

        problems: selectedProblems,

        habits: completedHabits,

        reflection:
            document.getElementById(
                "reflectionText"
            ).value,

        date: new Date().toDateString()

    };

    localStorage.setItem(
        "anchorData",
        JSON.stringify(data)
    );

}


/* ================= LOAD ================= */

function loadData() {

    const saved =
        localStorage.getItem(
            "anchorData"
        );

    if (!saved) return;

    try {

        const data =
            JSON.parse(saved);


        selectedMood =
            data.mood || "";


        selectedProblems =
            data.problems || [];


        completedHabits =
            data.habits || [];


        if (data.reflection) {

            document.getElementById(
                "reflectionText"
            ).value =
                data.reflection;

        }


        updateStats();

        updateWeek();

    }

    catch (error) {

        console.log(
            "Could not load saved data."
        );

    }

}


/* ================= NAVIGATION ================= */

function goToCheckin() {

    document
        .getElementById("checkin")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ================= MOOD ================= */

function selectMood(mood, element) {

    selectedMood = mood;


    document
        .querySelectorAll(".mood")
        .forEach(button => {

            button.classList.remove(
                "selected"
            );

        });


    element.classList.add(
        "selected"
    );


    document
        .getElementById("problemPart")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

}


/* ================= PROBLEMS ================= */

function toggleProblem(
    element,
    problem
) {

    if (
        selectedProblems.includes(problem)
    ) {

        selectedProblems =
            selectedProblems.filter(
                item =>
                    item !== problem
            );

        element.classList.remove(
            "selected"
        );

    }

    else {

        selectedProblems.push(
            problem
        );

        element.classList.add(
            "selected"
        );

    }

}


/* ================= FINISH CHECK-IN ================= */

function finishCheckin() {

    if (!selectedMood) {

        alert(
            "Choose how you're feeling first."
        );

        return;

    }


    createPlan();

    saveData();

    updateStats();

    updateWeek();


    document
        .getElementById("plan")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ================= CREATE PLAN ================= */

function createPlan() {

    const title =
        document.getElementById(
            "planTitle"
        );

    const content =
        document.getElementById(
            "planContent"
        );


    let steps = [];


    if (
        selectedMood === "Great" ||
        selectedMood === "Okay"
    ) {

        steps.push(
            "Notice what is helping you feel this way and try to carry one of those things into tomorrow."
        );

    }


    if (
        selectedMood === "Meh"
    ) {

        steps.push(
            "Choose one small supportive thing you can do for yourself today."
        );

    }


    if (
        selectedMood === "Struggling" ||
        selectedMood === "Need support"
    ) {

        steps.push(
            "Tell one trusted person that you've been having a difficult time."
        );

        steps.push(
            "Reduce today's expectations to the next manageable thing rather than solving everything at once."
        );

    }


    if (
        selectedProblems.includes(
            "Studies"
        )
    ) {

        steps.push(
            "Choose your most important study task and focus only on that one first."
        );

    }


    if (
        selectedProblems.includes(
            "Family"
        )
    ) {

        steps.push(
            "Think about what you need from the situation and, if it feels safe, consider talking to someone you trust."
        );

    }


    if (
        selectedProblems.includes(
            "Friends"
        )
    ) {

        steps.push(
            "Separate what happened from what you're assuming it means, then decide whether you want to talk or take some space."
        );

    }


    if (
        selectedProblems.includes(
            "Health"
        )
    ) {

        steps.push(
            "If you're worried about your health, write down what you've noticed and speak with a trusted adult or healthcare professional."
        );

    }


    if (
        selectedProblems.includes(
            "Relationships"
        )
    ) {

        steps.push(
            "Think about what you need and what boundaries would help you feel respected."
        );

    }


    if (
        selectedProblems.includes(
            "Overwhelmed"
        )
    ) {

        steps.push(
            "Write down the three biggest things on your mind and choose only one to deal with first."
        );

    }


    if (steps.length === 0) {

        steps.push(
            "Take a few minutes to pause and identify one thing that would make today slightly easier."
        );

    }


    title.textContent =
        "One step at a time.";


    content.innerHTML = "";


    steps
        .slice(0,5)
        .forEach(
            (step,index) => {

                const item =
                    document.createElement(
                        "div"
                    );

                item.className =
                    "plan-item";


                item.innerHTML = `

                    <div class="plan-number">
                        ${index + 1}
                    </div>

                    <div>
                        ${step}
                    </div>

                `;


                content.appendChild(
                    item
                );

            }
        );

}


/* ================= HABITS ================= */

function toggleHabit(
    element,
    habit
) {

    if (
        completedHabits.includes(habit)
    ) {

        completedHabits =
            completedHabits.filter(
                item =>
                    item !== habit
            );

        element.classList.remove(
            "done"
        );

    }

    else {

        completedHabits.push(
            habit
        );

        element.classList.add(
            "done"
        );

    }


    updateStats();

    updateWeek();

    saveData();

}


/* ================= STATS ================= */

function updateStats() {

    document
        .getElementById(
            "habitNumber"
        )
        .textContent =
        completedHabits.length;


    document
        .getElementById(
            "checkinNumber"
        )
        .textContent =
        selectedMood ? "1" : "0";


    document
        .getElementById(
            "streakNumber"
        )
        .textContent =
        selectedMood ? "1" : "0";

}


/* ================= WEEK ================= */

function updateWeek() {

    document
        .getElementById(
            "weeklyMood"
        )
        .textContent =
        selectedMood || "—";


    document
        .getElementById(
            "weeklyHabits"
        )
        .textContent =
        completedHabits.length;

}


/* ================= BODY PROMPT ================= */

function newBodyPrompt() {

    const random =
        Math.floor(
            Math.random() *
            bodyPrompts.length
        );


    document
        .getElementById(
            "bodyPrompt"
        )
        .textContent =
        bodyPrompts[random];

}


/* ================= REFLECTION ================= */

function saveReflection() {

    const reflection =
        document
            .getElementById(
                "reflectionText"
            )
            .value
            .trim();


    if (!reflection) {

        alert(
            "Write something first if you'd like to save a reflection."
        );

        return;

    }


    saveData();


    alert(
        "Your reflection has been saved on this device."
    );

}


/* ================= SUPPORT MODAL ================= */

function openSupport() {

    document
        .getElementById(
            "supportModal"
        )
        .classList.add(
            "show"
        );

}


function closeSupport() {

    document
        .getElementById(
            "supportModal"
        )
        .classList.remove(
            "show"
        );

}


/* ================= TRUSTED PERSON ================= */

function trustedPerson() {

    closeSupport();


    showMessage(`

        <div class="modal-icon">
            🫂
        </div>

        <h2>
            Start with someone you trust.
        </h2>

        <p>
            You don't need to explain everything
            perfectly. You can simply say:
        </p>

        <div class="plan-item"
             style="margin-top:20px;">

            "I've been having a difficult time
            lately. I don't need you to fix
            everything — I just need someone
            to listen."

        </div>

        <button
            class="dark-btn"
            onclick="copySupportMessage()"
        >
            Copy message
        </button>

    `);

}


/* ================= PROFESSIONAL HELP ================= */

function professionalHelp() {

    closeSupport();


    showMessage(`

        <div class="modal-icon">
            🧑‍⚕️
        </div>

        <h2>
            Professional support
        </h2>

        <p>
            If something has been affecting you
            for a while or feels difficult to
            manage, consider speaking with a
            qualified professional.
        </p>

        <div class="plan-item"
             style="margin-top:20px;">

            🏫 School or college counselor

        </div>

        <div class="plan-item">

            🧑‍⚕️ Qualified psychologist,
            counselor or doctor

        </div>

        <div class="plan-item">

            🫂 Ask a trusted adult to help
            you find appropriate support

        </div>

    `);

}


/* ================= SAFETY CHECK ================= */

function safetyCheck() {

    closeSupport();


    showMessage(`

        <div class="modal-icon">
            🫂
        </div>

        <h2>
            Please don't handle this alone.
        </h2>

        <p>
            If you feel like you might hurt yourself
            or you don't feel safe right now, please
            move toward real-world support rather
            than staying alone with the app.
        </p>

        <div class="support-options">

            <button onclick="trustedPerson()">
                🫂 Go to a trusted adult
            </button>

            <button onclick="professionalHelp()">
                🧑‍⚕️ Get professional help
            </button>

        </div>

        <p class="small-note">
            If you are in immediate danger,
            contact your local emergency service
            or ask someone nearby to get emergency
            help for you.
        </p>

    `);

}


/* ================= MESSAGE MODAL ================= */

function showMessage(content) {

    document
        .getElementById(
            "messageContent"
        )
        .innerHTML =
        content;


    document
        .getElementById(
            "messageModal"
        )
        .classList.add(
            "show"
        );

}


function closeMessage() {

    document
        .getElementById(
            "messageModal"
        )
        .classList.remove(
            "show"
        );

}


/* ================= COPY SUPPORT MESSAGE ================= */

function copySupportMessage() {

    const text =
        "I've been having a difficult time lately. I don't need you to fix everything — I just need someone to listen.";

    navigator.clipboard
        .writeText(text)
        .then(() => {

            alert(
                "Message copied!"
            );

        })
        .catch(() => {

            alert(
                text
            );

        });

}


/* ================= CLOSE MODAL OUTSIDE ================= */

document
    .getElementById(
        "supportModal"
    )
    .addEventListener(
        "click",
        function(event) {

            if (
                event.target === this
            ) {

                closeSupport();

            }

        }
    );


document
    .getElementById(
        "messageModal"
    )
    .addEventListener(
        "click",
        function(event) {

            if (
                event.target === this
            ) {

                closeMessage();

            }

        }
    );


/* ================= START APP ================= */

loadData();