package ali.movie.movie_ticket_rest.controller;

import ali.movie.movie_ticket_rest.domain.Film;
import ali.movie.movie_ticket_rest.repository.FilmRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/films")
@CrossOrigin(origins = "*")
public class FilmController {

    private final FilmRepository repo;

    public FilmController(FilmRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Film> getAll() throws Exception {
        return repo.findAll();
    }

    @PostMapping
    public String add(@RequestBody Film film) throws Exception {
        repo.save(film);
        return "Film added";
    }

    @PutMapping("/{id}/price")
    public String updatePrice(@PathVariable int id,
                              @RequestBody PriceDto dto) throws Exception {
        repo.updatePrice(id, dto.newPrice);
        return "Price updated";
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable int id) throws Exception {
        repo.delete(id);
        return "Film deleted";
    }

    public static class PriceDto {
        public double newPrice;
    }
}