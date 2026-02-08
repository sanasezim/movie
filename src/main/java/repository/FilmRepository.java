package ali.movie.movie_ticket_rest.repository;

import ali.movie.movie_ticket_rest.domain.Film;
import org.springframework.stereotype.Repository;

import javax.sql.DataSource;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@Repository
public class FilmRepository {

    private final DataSource dataSource;

    public FilmRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public List<Film> findAll() throws SQLException {
        List<Film> list = new ArrayList<>();

        String sql = "SELECT id, title, genre, price FROM films ORDER BY id";

        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {
                list.add(new Film(
                        rs.getInt("id"),
                        rs.getString("title"),
                        rs.getString("genre"),
                        rs.getDouble("price")
                ));
            }
        }
        return list;
    }

    public void save(Film film) throws SQLException {
        String sql = "INSERT INTO films(title, genre, price) VALUES (?,?,?)";

        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {

            ps.setString(1, film.getTitle());
            ps.setString(2, film.getGenre());
            ps.setDouble(3, film.getPrice());
            ps.executeUpdate();
        }
    }

    public void updatePrice(int id, double price) throws SQLException {
        String sql = "UPDATE films SET price=? WHERE id=?";

        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {

            ps.setDouble(1, price);
            ps.setInt(2, id);
            ps.executeUpdate();
        }
    }

    public void delete(int id) throws SQLException {
        String sql = "DELETE FROM films WHERE id=?";

        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.executeUpdate();
        }
    }
}