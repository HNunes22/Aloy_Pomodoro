import { Container } from "../../components/Container";
import { GenericHTML } from "../../components/GenericHTML";
import { Heading } from "../../components/Heading";
import { MainTemplate } from "../../templates/MainTemplate";


export function NotFound() {
  return (
    <MainTemplate>

      <Container>

        <GenericHTML>
          <Heading>
            ERROR 404 - Not Found Page
          </Heading>
        </GenericHTML>

      </Container>

    </MainTemplate>
  )
}