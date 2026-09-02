import { AppleIcon } from "lucide-react";
import { Container } from "../../components/Container";
import { GenericHTML } from "../../components/GenericHTML";
import { Heading } from "../../components/Heading";
import { MainTemplate } from "../../templates/MainTemplate";


export function AboutPomodoro() {
  return (
    <MainTemplate>

      <Container>

        <GenericHTML>
          <Heading>
            The Pomodoro Technique <AppleIcon color="red"/>
          </Heading>

          <p>
            The Pomodoro Technique is a simple time-management method that helps you stay focused while studying or working.
          </p>
          <hr />
          <h2>
            What is the Pomodoro Technique?
          </h2>

          <p>
            The basic idea is to divide your study time into short periods of focused work followed by short breaks.
          </p>

          <hr />

          <h3>
            A traditional Pomodoro cycle works like this:
          </h3>

          <ol>
            <li><strong>Choose a task</strong> you want to work on</li>
            <li>Work for <strong>25 minutes</strong> without interruptions</li>
            <li>Take a <strong>5-minutes break</strong></li>
            <li>Repeat this process <strong>four times</strong></li>
            <li>After four Pomodoros, take a <strong>longer break</strong>, usually 15/30 minutes.</li>
          </ol>

          <hr />

          <h2>Exemple </h2>
          <h3>Imagine you're studying programming:</h3>

          <ul>
            <li><strong>9:00 - 9:25</strong> → Study JavaScript</li>
            <li><strong>9:25 - 9:30</strong> → Break</li>
            <li><strong>9:30 - 9:55</strong> → Practice JavaScript</li>
            <li><strong>9:55 - 10:00</strong> → Break</li>
            <li><strong>10:00 - 10:25</strong> → Do exercises</li>
            <li><strong>10:25 - 10:30</strong> → Break</li>
            <li><strong>10:30 - 10:55</strong> → Review what you learned</li>
            <li><strong>10:55 - 11:15</strong> → Long break</li>
          </ul>

          <p>
            The important part is that during the 25-minute work period, you try to focus only on your chosen task.
          </p>

          <hr />


        </GenericHTML>

      </Container>

    </MainTemplate>
  )
}